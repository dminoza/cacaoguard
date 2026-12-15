import { useCallback, useEffect, useState } from "react";
import { api, MissionState } from "../services/api";
import { useDrones } from "../context/DroneContext";

// Polls the backend for the selected drone's waypoint mission, pre-start checks and messages.
export function useMission(intervalMs = 2000) {
	const { droneId } = useDrones();
	const [state, setState] = useState<MissionState | null>(null);
	const [error, setError] = useState<string | null>(null);

	const refresh = useCallback(async () => {
		if (droneId == null) return;
		try {
			setState(await api.missionState(droneId));
			setError(null);
		} catch (e: any) {
			setError(e?.message || "Can't reach the detection server");
		}
	}, [droneId]);

	useEffect(() => {
		setState(null);
		refresh();
		const id = setInterval(refresh, intervalMs);
		return () => clearInterval(id);
	}, [refresh, intervalMs]);

	return { state, setState, error, refresh };
}
