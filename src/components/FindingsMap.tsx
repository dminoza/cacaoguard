import React, { useEffect, useMemo, useRef } from "react";
import { Platform, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { api, Finding } from "../services/api";
import { COLORS as C } from "./scanFormat";

// What the map page gets: only findings with a GPS position, with the photo URL filled in.
type MapPoint = {
	id: number;
	lat: number;
	lon: number;
	cls: string;
	conf: number;
	healthy: boolean;
	alt: number | null;
	t: number;
	photo: string | null;
};

// A Leaflet page (same library and Esri satellite tiles as the Pi's mission-control page). The app sends it
// findings with window.setFindings(points, fit), so live updates during a scan don't reload the map or reset the zoom.
const MAP_HTML = `<!DOCTYPE html>
<html><head>
<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1">
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css">
<style>
  html, body, #map { margin: 0; height: 100%; background: #1D3027; font-family: -apple-system, system-ui, sans-serif; }
  .pop b { font-size: 14px; } .pop .m { color: #617169; font-size: 12px; margin-top: 2px; }
  .pop img { width: 150px; border-radius: 8px; margin-top: 6px; display: block; }
  .pop a { color: #B46A3C; font-weight: 600; font-size: 12px; }
  #offline { position: absolute; inset: 0; display: none; align-items: center; justify-content: center;
             color: #E7D8C6; font-size: 13px; text-align: center; padding: 20px; }
</style>
</head><body>
<div id="map"></div>
<div id="offline">The map needs an internet connection (the Leaflet library could not load).</div>
<script src="https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js"></script>
<script>
  var map, layer, pending = null;
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return "&#" + c.charCodeAt(0) + ";"; }); }
  if (!window.L) {
    document.getElementById("offline").style.display = "flex";
  } else {
    map = L.map("map", { zoomControl: true, attributionControl: false, maxZoom: 21 }).setView([8.4858, 124.6565], 17);
    var sat = L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
      { maxZoom: 21, maxNativeZoom: 19 }).addTo(map);
    var street = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 21, maxNativeZoom: 19 });
    L.control.layers({ "Satellite": sat, "Street": street }, null, { position: "topright" }).addTo(map);
    layer = L.layerGroup().addTo(map);
  }
  window.setFindings = function (points, fit) {
    if (!map) { pending = [points, fit]; return; }
    layer.clearLayers();
    var bounds = [];
    // healthy first, so the unhealthy markers are drawn on top
    points.slice().sort(function (a, b) { return b.healthy - a.healthy; }).forEach(function (p) {
      var color = p.healthy ? "#4F875E" : "#D96B4A";
      var m = L.circleMarker([p.lat, p.lon], { radius: p.healthy ? 7 : 9, color: "#fff", weight: 2,
        fillColor: color, fillOpacity: 0.95 });
      var html = '<div class="pop"><b style="color:' + color + '">' + esc(p.cls) + '</b> ' +
        '<span class="m">' + Math.round(p.conf * 100) + '%</span>' +
        '<div class="m">' + new Date(p.t * 1000).toLocaleTimeString() + (p.alt != null ? " • " + p.alt.toFixed(1) + " m up" : "") + '</div>' +
        '<div class="m">' + p.lat.toFixed(6) + ', ' + p.lon.toFixed(6) + '</div>' +
        (p.photo ? '<img src="' + esc(p.photo) + '">' : '') +
        '<div style="margin-top:6px"><a target="_blank" href="https://www.google.com/maps/search/?api=1&query=' + p.lat + ',' + p.lon + '">Open in Google Maps ↗</a></div></div>';
      m.bindPopup(html, { maxWidth: 180 });
      m.addTo(layer);
      bounds.push([p.lat, p.lon]);
    });
    if (fit && bounds.length) map.fitBounds(bounds, { padding: [30, 30], maxZoom: 20 });
  };
  window.addEventListener("message", function (e) {   // web (iframe): the app posts {points, fit}
    var d = e.data;
    if (d && d.cacaoguardMap) window.setFindings(d.points, d.fit);
  });
  if (pending) window.setFindings(pending[0], pending[1]);
</script>
</body></html>`;

type Props = {
	findings: Finding[];
	resetKey?: string | number; // when this changes the map zooms to fit the findings again (e.g. the scan id)
	height?: number;
};

export default function FindingsMap({ findings, resetKey, height = 320 }: Props) {
	const points: MapPoint[] = useMemo(
		() =>
			findings
				.filter((f) => f.lat != null && f.lon != null)
				.map((f) => ({
					id: f.id,
					lat: f.lat as number,
					lon: f.lon as number,
					cls: f.cls,
					conf: f.conf,
					healthy: f.healthy,
					alt: f.alt,
					t: f.t,
					photo: f.snapshot ? api.snapshotUrl(f.snapshot) : null,
				})),
		[findings],
	);

	if (points.length === 0) {
		return (
			<View style={[styles.empty, { height: Math.min(height, 140) }]}>
				<Ionicons name="location-outline" size={24} color={C.muted} />
				<Text style={styles.emptyText}>
					{findings.length ? "None of these findings has a GPS position (no 3D fix during the scan)." : "Nothing to show on the map."}
				</Text>
			</View>
		);
	}

	const unhealthy = points.filter((p) => !p.healthy).length;
	return (
		<View>
			<View style={[styles.frame, { height }]}>
				<MapSurface points={points} resetKey={resetKey} />
			</View>
			<View style={styles.legend}>
				<Legend color={C.danger} label={`Unhealthy (${unhealthy})`} />
				<Legend color={C.healthy} label={`Healthy (${points.length - unhealthy})`} />
				<Text style={styles.hint}>Tap a dot for details</Text>
			</View>
		</View>
	);
}

// Renders MAP_HTML and keeps it fed with points: an iframe on web, a WebView on iOS/Android.
function MapSurface({ points, resetKey }: { points: MapPoint[]; resetKey?: string | number }) {
	const ready = useRef(false);
	const fitFor = useRef<string | number | undefined | null>(null); // resetKey we last zoomed to
	const iframeRef = useRef<any>(null);
	const webviewRef = useRef<any>(null);

	const send = () => {
		if (!ready.current) return;
		const fit = fitFor.current !== (resetKey ?? "default");
		fitFor.current = resetKey ?? "default";
		if (Platform.OS === "web") {
			iframeRef.current?.contentWindow?.postMessage({ cacaoguardMap: true, points, fit }, "*");
		} else {
			webviewRef.current?.injectJavaScript(`window.setFindings(${JSON.stringify(points)}, ${fit}); true;`);
		}
	};

	useEffect(send, [points, resetKey]);

	const onLoad = () => {
		ready.current = true;
		fitFor.current = null; // a fresh page always zooms to the findings
		send();
	};

	if (Platform.OS === "web") {
		return React.createElement("iframe", {
			ref: iframeRef,
			srcDoc: MAP_HTML,
			onLoad,
			style: { border: 0, width: "100%", height: "100%" },
			title: "Findings map",
		});
	}

	// Required here, not imported at the top, so the web bundle never loads the native-only module.
	const { WebView } = require("react-native-webview");
	return (
		<WebView
			ref={webviewRef}
			source={{ html: MAP_HTML, baseUrl: "https://cacaoguard.local/" }}
			originWhitelist={["*"]}
			onLoadEnd={onLoad}
			javaScriptEnabled
			mixedContentMode="always" // pod photos come from the laptop backend over plain http
			setSupportMultipleWindows={false}
			style={{ flex: 1, backgroundColor: C.dark }}
		/>
	);
}

function Legend({ color, label }: { color: string; label: string }) {
	return (
		<View style={styles.legendItem}>
			<View style={[styles.dot, { backgroundColor: color }]} />
			<Text style={styles.legendText}>{label}</Text>
		</View>
	);
}

const styles = StyleSheet.create({
	frame: { borderRadius: 16, overflow: "hidden", backgroundColor: C.dark },
	empty: {
		borderRadius: 16,
		backgroundColor: C.bg,
		alignItems: "center",
		justifyContent: "center",
		gap: 6,
		padding: 16,
	},
	emptyText: { color: C.muted, fontSize: 12, textAlign: "center" },
	legend: { flexDirection: "row", alignItems: "center", gap: 14, marginTop: 8 },
	legendItem: { flexDirection: "row", alignItems: "center", gap: 6 },
	dot: { width: 10, height: 10, borderRadius: 5, borderWidth: 2, borderColor: "#fff" },
	legendText: { color: C.dark, fontSize: 12, fontWeight: "600" },
	hint: { color: C.muted, fontSize: 11, marginLeft: "auto" },
});
