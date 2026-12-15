import { useEffect, useRef, useState } from "react";
import { WS_URL } from "../config";
import { Finding, LiveMessage } from "../services/api";

const MAX_RECENT = 20;

export type LiveFeed = {
	connected: boolean; // WebSocket to the backend is open
	frameUri: string | null; // newest annotated frame as a data: URI
	message: LiveMessage | null; // newest message (telemetry, status, scan totals, detections)
	recentUnhealthy: Finding[]; // unhealthy findings of the running scan, newest first
};

// Live drone video + detections from the backend's /ws/live. Reconnects by itself.
export function useLiveFeed(): LiveFeed {
	const [connected, setConnected] = useState(false);
	const [frameUri, setFrameUri] = useState<string | null>(null);
	const [message, setMessage] = useState<LiveMessage | null>(null);
	const [recentUnhealthy, setRecentUnhealthy] = useState<Finding[]>([]);
	const scanId = useRef<number | null>(null);

	useEffect(() => {
		let ws: WebSocket | null = null;
		let timer: ReturnType<typeof setTimeout> | null = null;
		let delay = 1000;
		let closed = false;

		const connect = () => {
			ws = new WebSocket(WS_URL);
			ws.onopen = () => {
				setConnected(true);
				delay = 1000;
			};
			ws.onmessage = (e) => {
				let msg: LiveMessage;
				try {
					msg = JSON.parse(e.data as string);
				} catch {
					return;
				}
				const id = msg.scan?.id ?? null;
				if (id !== scanId.current) {
					scanId.current = id;
					setRecentUnhealthy([]);
				}
				if (msg.frame) setFrameUri("data:image/jpeg;base64," + msg.frame);
				const bad = (msg.new_findings || []).filter((f) => !f.healthy);
				if (bad.length) setRecentUnhealthy((prev) => [...bad.reverse(), ...prev].slice(0, MAX_RECENT));
				setMessage(msg);
			};
			ws.onclose = () => {
				setConnected(false);
				if (closed) return;
				timer = setTimeout(connect, delay);
				delay = Math.min(delay * 2, 10000);
			};
			ws.onerror = () => ws?.close();
		};

		connect();
		return () => {
			closed = true;
			if (timer) clearTimeout(timer);
			ws?.close();
		};
	}, []);

	return { connected, frameUri, message, recentUnhealthy };
}
