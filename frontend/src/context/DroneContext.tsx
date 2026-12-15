// src/context/DroneContext.tsx
// The drones on the backend and which one this phone is watching (saved on the phone). Monitoring, the live
// feed, missions and new scans all use the selected drone. The list refreshes every few seconds.
import React, { createContext, ReactNode, useCallback, useContext, useEffect, useMemo, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { api, Drone } from "../services/api";
import { AuthContext } from "./AuthContext";

const SELECTED_KEY = "cacaoguard.drone";
const REFRESH_MS = 4000;

type DroneContextType = {
	drones: Drone[];
	droneId: number | null; // selected drone (null until the list has loaded)
	drone: Drone | null;
	select: (id: number) => void;
	reload: () => Promise<void>;
	error: string | null;
};

export const DroneContext = createContext<DroneContextType>({
	drones: [],
	droneId: null,
	drone: null,
	select: () => {},
	reload: async () => {},
	error: null,
});

export const useDrones = () => useContext(DroneContext);

export const DroneProvider = ({ children }: { children: ReactNode }) => {
	const { user } = useContext(AuthContext);
	const [drones, setDrones] = useState<Drone[]>([]);
	const [droneId, setDroneId] = useState<number | null>(null);
	const [saved, setSaved] = useState<number | null | undefined>(undefined); // undefined = not read yet
	const [error, setError] = useState<string | null>(null);

	useEffect(() => {
		AsyncStorage.getItem(SELECTED_KEY)
			.then((v) => setSaved(v ? Number(v) : null))
			.catch(() => setSaved(null));
	}, []);

	const reload = useCallback(async () => {
		try {
			setDrones(await api.listDrones());
			setError(null);
		} catch (e: any) {
			setError(e?.message || "Could not load the drones");
		}
	}, []);

	useEffect(() => {
		if (!user) {
			setDrones([]);
			return;
		}
		reload();
		const id = setInterval(reload, REFRESH_MS);
		return () => clearInterval(id);
	}, [user, reload]);

	// keep a selected drone that still exists: the saved one, else the first
	useEffect(() => {
		if (saved === undefined || !drones.length) return;
		if (droneId != null && drones.some((d) => d.id === droneId)) return;
		setDroneId(saved != null && drones.some((d) => d.id === saved) ? saved : drones[0].id);
	}, [drones, saved, droneId]);

	const select = useCallback((id: number) => {
		setDroneId(id);
		setSaved(id);
		AsyncStorage.setItem(SELECTED_KEY, String(id)).catch(() => {});
	}, []);

	const value = useMemo(
		() => ({ drones, droneId, drone: drones.find((d) => d.id === droneId) ?? null, select, reload, error }),
		[drones, droneId, select, reload, error],
	);
	return <DroneContext.Provider value={value}>{children}</DroneContext.Provider>;
};

// One line about what a drone is doing, for lists.
export function droneStatus(d: Drone): string {
	const t = d.telemetry || {};
	return [
		d.video_live ? "camera live" : "no video",
		t.pi_reachable ? (t.link ? `${t.mode || "?"}${t.armed ? " · armed" : ""}` : "Pi OK, no flight controller") : "Pi offline",
		t.battery_percent != null ? `battery ${t.battery_percent}%` : t.voltage != null ? `${t.voltage.toFixed(1)} V` : null,
		d.scan ? `scanning (#${d.scan.id})` : null,
	]
		.filter(Boolean)
		.join(" · ");
}

// green: camera and flight controller up; amber: partly; grey: offline
export function droneTone(d: Drone): "success" | "warning" | "neutral" {
	const t = d.telemetry || {};
	return d.video_live && t.link ? "success" : d.video_live || t.pi_reachable ? "warning" : "neutral";
}
