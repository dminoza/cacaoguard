"""YOLO cacao health detector. Without a model file it runs in "no model" mode and passes frames through."""

from pathlib import Path

import cv2

import config

GREEN = (94, 135, 79)     # BGR of #4F875E (healthy)
RED = (74, 107, 217)      # BGR of #D96B4A (not healthy)


class Detector:
    def __init__(self, model_path, conf, imgsz, device=""):
        self.conf, self.imgsz = conf, imgsz
        self.model = None
        self.names = {}
        self.error = None
        self.device = device
        if not model_path:
            self.error = "no MODEL_PATH set: showing video without detection"
            return
        if not Path(model_path).exists():
            self.error = "model file not found: %s" % model_path
            return
        try:
            from ultralytics import YOLO
            self.model = YOLO(model_path)
            self.names = dict(self.model.names)
            if not self.device and not model_path.endswith(".onnx"):
                try:
                    import torch
                    self.device = "mps" if torch.backends.mps.is_available() else "cpu"
                except ImportError:
                    self.device = "cpu"
        except Exception as e:
            self.model = None
            self.error = "could not load model: %s" % e

    @property
    def loaded(self):
        return self.model is not None

    def classes(self):
        return [{"id": i, "name": n, "healthy": config.is_healthy(n)} for i, n in sorted(self.names.items())]

    def detect(self, frame):
        """Returns a list of {cls, conf, box: [x1, y1, x2, y2] in pixels, healthy}."""
        if not self.loaded:
            return []
        kwargs = {"conf": self.conf, "imgsz": self.imgsz, "verbose": False}
        if self.device:
            kwargs["device"] = self.device
        result = self.model.predict(frame, **kwargs)[0]
        out = []
        for box in result.boxes:
            cls_id = int(box.cls[0])
            name = self.names.get(cls_id, str(cls_id))
            x1, y1, x2, y2 = (float(v) for v in box.xyxy[0].tolist())
            out.append({"cls": name, "conf": round(float(box.conf[0]), 3),
                        "box": [round(x1), round(y1), round(x2), round(y2)],
                        "healthy": config.is_healthy(name)})
        return out


def annotate(frame, detections):
    img = frame.copy()
    for d in detections:
        x1, y1, x2, y2 = d["box"]
        color = GREEN if d["healthy"] else RED
        cv2.rectangle(img, (x1, y1), (x2, y2), color, 2)
        label = "%s %.0f%%" % (d["cls"], d["conf"] * 100)
        (tw, th), _ = cv2.getTextSize(label, cv2.FONT_HERSHEY_SIMPLEX, 0.5, 1)
        ty = max(y1, th + 6)
        cv2.rectangle(img, (x1, ty - th - 6), (x1 + tw + 6, ty), color, -1)
        cv2.putText(img, label, (x1 + 3, ty - 4), cv2.FONT_HERSHEY_SIMPLEX, 0.5, (255, 255, 255), 1, cv2.LINE_AA)
    return img
