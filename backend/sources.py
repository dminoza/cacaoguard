"""Frame sources. Each keeps only the newest frame, so slow inference never builds up a delay."""

import threading
import time

import cv2
import httpx
import numpy as np


class LatestFrame:
    def __init__(self):
        self._lock = threading.Lock()
        self._frame = None
        self._seq = 0
        self._time = 0.0
        self.error = None
        self.stopped = False   # set by stop(): the reader thread ends at its next frame or retry

    def put(self, frame):
        with self._lock:
            self._frame, self._seq, self._time = frame, self._seq + 1, time.time()

    def get(self):
        with self._lock:
            return self._frame, self._seq

    def age(self):
        return time.time() - self._time if self._time else None

    def start(self):
        threading.Thread(target=self._run, daemon=True, name=type(self).__name__).start()
        return self

    def stop(self):
        self.stopped = True


class PiMjpegSource(LatestFrame):
    """Reads the Pi mission-control server's /video.mjpg (multipart JPEG) and keeps the newest frame."""

    def __init__(self, pi_url, key):
        super().__init__()
        self.url = "%s/video.mjpg" % pi_url
        self.key = key

    def _run(self):
        backoff = 1.0
        while not self.stopped:
            try:
                with httpx.stream("GET", self.url, params={"key": self.key},
                                  timeout=httpx.Timeout(10.0, read=5.0)) as r:
                    if r.status_code != 200:
                        raise RuntimeError("Pi answered %d%s" % (r.status_code, " (wrong access key)" if r.status_code == 403 else ""))
                    self.error = None
                    backoff = 1.0
                    self._read_parts(r.iter_bytes())
            except Exception as e:  # network down, Pi rebooting, ...: keep trying
                self.error = "Pi video: %s" % e
            time.sleep(backoff)
            backoff = min(backoff * 2, 10.0)

    def _read_parts(self, chunks):
        buf = b""
        for chunk in chunks:
            if self.stopped:
                return
            buf += chunk
            while True:
                # each part: "--frame\r\nContent-Type: image/jpeg\r\nContent-Length: N\r\n\r\n<N bytes>\r\n"
                head_end = buf.find(b"\r\n\r\n")
                if head_end < 0:
                    break
                length = None
                for line in buf[:head_end].split(b"\r\n"):
                    if line.lower().startswith(b"content-length:"):
                        length = int(line.split(b":", 1)[1])
                if length is None:     # no length: fall back to finding the JPEG end marker
                    end = buf.find(b"\xff\xd9", head_end)
                    if end < 0:
                        break
                    jpg, buf = buf[head_end + 4:end + 2], buf[end + 2:]
                else:
                    start = head_end + 4
                    if len(buf) < start + length:
                        break
                    jpg, buf = buf[start:start + length], buf[start + length:]
                frame = cv2.imdecode(np.frombuffer(jpg, np.uint8), cv2.IMREAD_COLOR)
                if frame is not None:
                    self.put(frame)
            if len(buf) > 2_000_000:   # garbage: resync
                buf = b""


class CvSource(LatestFrame):
    """A webcam (number) or a video file, for testing without the drone. Files loop."""

    def __init__(self, spec):
        super().__init__()
        self.spec = 0 if spec == "webcam" else int(spec) if spec.isdigit() else spec
        self.is_file = isinstance(self.spec, str)

    def _run(self):
        while not self.stopped:
            cap = cv2.VideoCapture(self.spec)
            if not cap.isOpened():
                self.error = "can't open video source %r" % (self.spec,)
                time.sleep(2)
                continue
            self.error = None
            fps = cap.get(cv2.CAP_PROP_FPS) or 25
            while not self.stopped:
                ok, frame = cap.read()
                if not ok:
                    break
                self.put(frame)
                if self.is_file:
                    time.sleep(1.0 / fps)   # play files at their own speed
            cap.release()
            if not self.is_file:
                self.error = "camera stopped"
                time.sleep(2)


def make_source(spec, pi_url, pi_key):
    if spec == "pi":
        return PiMjpegSource(pi_url, pi_key).start()
    return CvSource(spec).start()
