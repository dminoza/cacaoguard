import { useCallback, useEffect, useRef, useState } from "react";
import { useFocusEffect } from "@react-navigation/native";
import { api } from "../services/api";

const LIVE_POLL_MS = 3000;

// Loads data from the backend when the screen comes into view, and keeps reloading every few seconds while
// `isLive(data)` says it is still changing (a scan is recording).
export function useBackendData<T>(load: () => Promise<T>, isLive: (data: T) => boolean) {
	const [data, setData] = useState<T | null>(null);
	const [error, setError] = useState<string | null>(null);
	const [loading, setLoading] = useState(true);
	const [refreshing, setRefreshing] = useState(false);
	const loadRef = useRef(load);
	loadRef.current = load;

	const reload = useCallback(async () => {
		try {
			setData(await loadRef.current());
			setError(null);
		} catch (e: any) {
			setError(e?.message || "Could not reach the detection server");
		} finally {
			setLoading(false);
		}
	}, []);

	const refresh = useCallback(async () => {
		setRefreshing(true);
		await reload();
		setRefreshing(false);
	}, [reload]);

	useFocusEffect(
		useCallback(() => {
			reload();
		}, [reload]),
	);

	const live = data !== null && isLive(data);
	useEffect(() => {
		if (!live) return;
		const id = setInterval(reload, LIVE_POLL_MS);
		return () => clearInterval(id);
	}, [live, reload]);

	return { data, error, loading, refreshing, refresh };
}

export const useScanList = () => useBackendData(api.listScans, (scans) => scans.some((s) => s.active));

export const useScanDetail = (id: number) =>
	useBackendData(() => api.getScan(id), (scan) => scan.active);
