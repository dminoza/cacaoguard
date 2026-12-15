// src/context/AuthContext.tsx
// Sign-in against cacaoguard_backend (same accounts as the web app). The session is saved on the phone and
// belongs to one backend address: a different EXPO_PUBLIC_BACKEND_URL means signing in again.
import React, { createContext, ReactNode, useCallback, useEffect, useMemo, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { BACKEND_URL } from "../config";
import { api, canOperate, setAuthToken, setUnauthorizedHandler, User } from "../services/api";

const SESSION_KEY = "cacaoguard.session"; // { url, token, user }
const ENDED = "Your sign-in ended. Sign in again.";

// Which app layout to show: "admin" = operator, admin and superadmin (monitoring, missions, reports);
// "farmer" = viewer and farmer (watch only). null = signed out.
export type UserRole = "admin" | "farmer" | null;

type AuthContextType = {
	ready: boolean; // the saved sign-in has been loaded
	user: User | null;
	userRole: UserRole;
	authNote: string | null; // why the user was signed out (shown on the sign-in screen)
	signIn: (username: string, password: string) => Promise<void>;
	signOut: (note?: string) => Promise<void>;
	signedOut: (note?: string) => void; // the backend ended the session (401 / WebSocket 4401)
};

export const AuthContext = createContext<AuthContextType>({
	ready: false,
	user: null,
	userRole: null,
	authNote: null,
	signIn: async () => {},
	signOut: async () => {},
	signedOut: () => {},
});

export const AuthProvider = ({ children }: { children: ReactNode }) => {
	const [ready, setReady] = useState(false);
	const [user, setUser] = useState<User | null>(null);
	const [authNote, setAuthNote] = useState<string | null>(null);

	const clearSession = useCallback((note?: string) => {
		setAuthToken("");
		setUser(null);
		setAuthNote(note ?? null);
		AsyncStorage.removeItem(SESSION_KEY).catch(() => {});
	}, []);

	useEffect(() => {
		(async () => {
			try {
				const raw = await AsyncStorage.getItem(SESSION_KEY);
				const session = raw ? JSON.parse(raw) : null;
				if (session?.token && session.url === BACKEND_URL) {
					setAuthToken(session.token);
					setUser(session.user);
					// still valid? (offline: keep it; the backend answers 401 later if not)
					api.me().then(
						(r) => setUser(r.user),
						(e) => e?.status === 401 && clearSession(ENDED),
					);
				}
			} catch {}
			setReady(true);
		})();
	}, [clearSession]);

	// any request answered 401 = the session is gone (expired, password changed, account removed)
	useEffect(() => {
		setUnauthorizedHandler(() => clearSession(ENDED));
		return () => setUnauthorizedHandler(null);
	}, [clearSession]);

	const signIn = useCallback(async (username: string, password: string) => {
		const r = await api.login(username.trim(), password);
		setAuthToken(r.token);
		setAuthNote(null);
		setUser(r.user);
		await AsyncStorage.setItem(SESSION_KEY, JSON.stringify({ url: BACKEND_URL, token: r.token, user: r.user }));
	}, []);

	const signOut = useCallback(
		async (note?: string) => {
			await api.logout().catch(() => {});
			clearSession(note);
		},
		[clearSession],
	);

	const userRole: UserRole = user ? (canOperate(user) ? "admin" : "farmer") : null;
	const value = useMemo(
		() => ({ ready, user, userRole, authNote, signIn, signOut, signedOut: (note?: string) => clearSession(note ?? ENDED) }),
		[ready, user, userRole, authNote, signIn, signOut, clearSession],
	);

	return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
