import { useContext, useEffect, useRef, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { useDrones } from "../context/DroneContext";
import { Finding, LiveMessage, wsUrl } from "../services/api";

const MAX_RECENT = 20;

export type LiveFeed = {
	connected: boolean; // WebSocket to the backend is open
	frameUri: string | null; // newest annotated frame as a data: URI
	message: LiveMessage | null; // newest message (telemetry, status, scan totals, detections)
	recentUnhealthy: Finding[]; // unhealthy findings of the running scan, newest first
};

// Live video + detections of the selected drone from the backend's /ws/live. Reconnects by itself, and starts
// over when another drone is picked.
export function useLiveFeed(): LiveFeed {
	const [connected, setConnected] = useState(false);
	const [frameUri, setFrameUri] = useState<string | null>(null);
	const [message, setMessage] = useState<LiveMessage | null>(null);
	const [recentUnhealthy, setRecentUnhealthy] = useState<Finding[]>([]);
	const scanId = useRef<number | null>(null);
	const { signedOut } = useContext(AuthContext);
	const authLost = useRef(signedOut);
	authLost.current = signedOut;
	const { droneId, reload } = useDrones();
	const reloadDrones = useRef(reload);
	reloadDrones.current = reload;

	useEffect(() => {
		if (droneId == null) return; // the drone list is still loading
		let ws: WebSocket | null = null;
		let timer: ReturnType<typeof setTimeout> | null = null;
		let delay = 1000;
		let closed = false;
		setConnected(false);
		setFrameUri(null);
		setMessage(null);
		setRecentUnhealthy([]);
		scanId.current = null;

		const connect = () => {
			ws = new WebSocket(wsUrl(droneId));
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
				if (msg.drone && msg.drone.id !== droneId) return;
				if (msg.type === "removed") {
					reloadDrones.current(); // an admin removed this drone: the list picks another one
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
			ws.onclose = (e) => {
				setConnected(false);
				if (closed) return;
				if (e.code === 4401) {
					authLost.current(); // signed out, password changed or account removed
					return;
				}
				if (e.code === 4404) {
					reloadDrones.current(); // this drone no longer exists
					return;
				}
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
	}, [droneId]);

	return { connected, frameUri, message, recentUnhealthy };
}
