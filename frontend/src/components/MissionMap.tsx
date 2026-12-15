import React, { useEffect, useRef } from "react";
import { Platform, StyleSheet, View } from "react-native";
import { MissionWaypoint } from "../services/api";
import { colors } from "../theme";

export type MissionMapData = {
	draft: MissionWaypoint[]; // the plan being edited (numbered, draggable)
	onboard: MissionWaypoint[] | null; // the mission on the drone, drawn dashed when it differs from the draft
	drone: { lat: number; lon: number; heading: number | null } | null;
	target: number | null; // index into onboard of the waypoint being flown to
	maxDist: number | null; // the Pi refuses waypoints farther than this from the drone (metres)
	selected: number | null;
	editable: boolean;
};

export type MissionMapEvent =
	| { type: "add"; lat: number; lon: number }
	| { type: "move"; index: number; lat: number; lon: number }
	| { type: "select"; index: number }
	| { type: "touch"; active: boolean };

// Leaflet + Esri satellite tiles, like the findings map and the Pi's own mission page. The app pushes the
// whole picture with window.setMission(data, fit); the page reports taps and drags back.
const MAP_HTML = `<!DOCTYPE html>
<html><head>
<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1">
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css">
<style>
  html, body, #map { margin: 0; height: 100%; background: #143326; font-family: -apple-system, system-ui, sans-serif; }
  .wp { width: 26px; height: 26px; border-radius: 13px; background: #1F4D3A; color: #fff; border: 2px solid #fff;
        display: flex; align-items: center; justify-content: center; font: 700 12px -apple-system, system-ui, sans-serif;
        box-shadow: 0 2px 6px rgba(0,0,0,.4); box-sizing: border-box; }
  .wp.sel { background: #B46A3C; transform: scale(1.15); }
  .wp.target { background: #2D7B74; box-shadow: 0 0 0 5px rgba(45,123,116,.45); }
  .wp.far { background: #C8553D; }
  .wp.done { background: #8C9A92; opacity: .75; }
  .drone { width: 34px; height: 34px; display: flex; align-items: center; justify-content: center; }
  #offline { position: absolute; inset: 0; display: none; align-items: center; justify-content: center;
             color: #E7D8C6; font-size: 13px; text-align: center; padding: 20px; }
</style>
</head><body>
<div id="map"></div>
<div id="offline">The map needs an internet connection (the Leaflet library could not load).</div>
<script src="https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js"></script>
<script>
  var map, draftLayer, onboardLayer, droneLayer, pending = null, editable = false;
  function post(msg) {
    msg.cacaoguardMission = true;
    var s = JSON.stringify(msg);
    if (window.ReactNativeWebView) window.ReactNativeWebView.postMessage(s);
    else if (window.parent !== window) window.parent.postMessage(msg, "*");
  }
  if (!window.L) {
    document.getElementById("offline").style.display = "flex";
  } else {
    map = L.map("map", { zoomControl: true, attributionControl: false, maxZoom: 21 }).setView([8.4858, 124.6565], 17);
    var sat = L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
      { maxZoom: 21, maxNativeZoom: 18 }).addTo(map);
    var street = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 21, maxNativeZoom: 19 });
    L.control.layers({ "Satellite": sat, "Street": street }, null, { position: "topright" }).addTo(map);
    onboardLayer = L.layerGroup().addTo(map);
    draftLayer = L.layerGroup().addTo(map);
    droneLayer = L.layerGroup().addTo(map);
    map.on("click", function (e) { if (editable) post({ type: "add", lat: e.latlng.lat, lon: e.latlng.lng }); });
    // tell the app while a finger is on the map, so the screen does not scroll instead of panning
    var el = document.getElementById("map");
    el.addEventListener("touchstart", function () { post({ type: "touch", active: true }); }, { passive: true });
    el.addEventListener("touchend", function () { post({ type: "touch", active: false }); }, { passive: true });
    el.addEventListener("touchcancel", function () { post({ type: "touch", active: false }); }, { passive: true });
  }
  function same(a, b) {
    if (!a || !b || a.length !== b.length) return false;
    for (var i = 0; i < a.length; i++)
      if (Math.abs(a[i].lat - b[i].lat) > 2e-6 || Math.abs(a[i].lon - b[i].lon) > 2e-6) return false;
    return true;
  }
  function dist(a, b) {
    var R = 6371000, r = Math.PI / 180, dLat = (b.lat - a.lat) * r, dLon = (b.lon - a.lon) * r;
    var h = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
    return 2 * R * Math.asin(Math.sqrt(h));
  }
  window.setMission = function (d, fit) {
    if (!map) { pending = [d, fit]; return; }
    editable = d.editable;
    onboardLayer.clearLayers(); draftLayer.clearLayers(); droneLayer.clearLayers();
    var bounds = [];
    var flying = d.onboard && d.target != null;
    // mission on the drone: dashed when it differs from the plan being edited
    if (d.onboard && d.onboard.length && (!same(d.onboard, d.draft) || flying)) {
      var pts = d.onboard.map(function (w) { return [w.lat, w.lon]; });
      L.polyline(pts, { color: "#9FE0D8", weight: 3, dashArray: "6 6", opacity: 0.9 }).addTo(onboardLayer);
      if (!same(d.onboard, d.draft)) d.onboard.forEach(function (w, i) {
        L.circleMarker([w.lat, w.lon], { radius: 5, color: "#9FE0D8", weight: 2, fillOpacity: 0.3 }).addTo(onboardLayer);
      });
      pts.forEach(function (p) { bounds.push(p); });
    }
    // drone, its reach (the Pi's max waypoint distance) and the line to the first waypoint
    if (d.drone) {
      if (d.maxDist) L.circle([d.drone.lat, d.drone.lon], { radius: d.maxDist, color: "#FFFFFF", weight: 1, opacity: 0.6,
        dashArray: "4 6", fill: false, interactive: false }).addTo(droneLayer);
      var rot = d.drone.heading == null ? 0 : d.drone.heading;
      var svg = '<svg width="34" height="34" viewBox="0 0 34 34" style="transform: rotate(' + rot + 'deg)">' +
        '<circle cx="17" cy="17" r="15" fill="rgba(180,106,60,.25)"/>' +
        '<path d="M17 4 L26 27 L17 22 L8 27 Z" fill="#B46A3C" stroke="#fff" stroke-width="2" stroke-linejoin="round"/></svg>';
      L.marker([d.drone.lat, d.drone.lon], { icon: L.divIcon({ className: "", html: '<div class="drone">' + svg + '</div>',
        iconSize: [34, 34], iconAnchor: [17, 17] }), interactive: false, zIndexOffset: 1000 }).addTo(droneLayer);
      bounds.push([d.drone.lat, d.drone.lon]);
    }
    // the plan being edited
    var following = flying && same(d.onboard, d.draft);
    var rest = following ? d.draft.slice(d.target) : d.draft;
    var line = rest.map(function (w) { return [w.lat, w.lon]; });
    if (d.drone && line.length) line.unshift([d.drone.lat, d.drone.lon]);
    if (following && d.target > 0) L.polyline(d.draft.slice(0, d.target + 1).map(function (w) { return [w.lat, w.lon]; }),
      { color: "#FFFFFF", weight: 2, opacity: 0.45, dashArray: "2 6" }).addTo(draftLayer);
    if (line.length > 1) L.polyline(line, { color: "#FFFFFF", weight: 3, opacity: 0.95 }).addTo(draftLayer);
    d.draft.forEach(function (w, i) {
      var cls = "wp";
      if (d.selected === i) cls += " sel";
      else if (following && d.target === i) cls += " target";
      else if (following && i < d.target) cls += " done";
      else if (d.drone && d.maxDist && dist(d.drone, w) > d.maxDist) cls += " far";
      var m = L.marker([w.lat, w.lon], { draggable: d.editable,
        icon: L.divIcon({ className: "", html: '<div class="' + cls + '">' + (i + 1) + '</div>', iconSize: [26, 26], iconAnchor: [13, 13] }) });
      m.on("click", function () { post({ type: "select", index: i }); });
      m.on("dragend", function (e) { var p = e.target.getLatLng(); post({ type: "move", index: i, lat: p.lat, lon: p.lng }); });
      m.addTo(draftLayer);
      bounds.push([w.lat, w.lon]);
    });
    if (fit) {
      if (bounds.length > 1) map.fitBounds(bounds, { padding: [40, 40], maxZoom: 19 });
      else if (bounds.length === 1) map.setView(bounds[0], 18);
    }
  };
  window.addEventListener("message", function (e) {   // web (iframe): the app posts {data, fit}
    var m = e.data;
    if (m && m.cacaoguardMissionData) window.setMission(m.data, m.fit);
  });
  if (pending) window.setMission(pending[0], pending[1]);
</script>
</body></html>`;

type Props = {
	data: MissionMapData;
	fitKey: number; // bump to zoom the map to the drone and waypoints
	onEvent: (e: MissionMapEvent) => void;
	height?: number;
};

export default function MissionMap({ data, fitKey, onEvent, height = 340 }: Props) {
	const ready = useRef(false);
	const fittedFor = useRef<number | null>(null);
	const iframeRef = useRef<any>(null);
	const webviewRef = useRef<any>(null);
	const onEventRef = useRef(onEvent);
	onEventRef.current = onEvent;

	const send = () => {
		if (!ready.current) return;
		const fit = fittedFor.current !== fitKey;
		fittedFor.current = fitKey;
		if (Platform.OS === "web") {
			iframeRef.current?.contentWindow?.postMessage({ cacaoguardMissionData: true, data, fit }, "*");
		} else {
			webviewRef.current?.injectJavaScript(`window.setMission(${JSON.stringify(data)}, ${fit}); true;`);
		}
	};
	useEffect(send, [data, fitKey]);

	// web: events come from the iframe through window messages
	useEffect(() => {
		if (Platform.OS !== "web") return;
		const handler = (e: MessageEvent) => {
			if (e.data && e.data.cacaoguardMission && e.source === iframeRef.current?.contentWindow) onEventRef.current(e.data);
		};
		window.addEventListener("message", handler);
		return () => window.removeEventListener("message", handler);
	}, []);

	const onLoad = () => {
		ready.current = true;
		fittedFor.current = null; // a fresh page always zooms to fit
		send();
	};

	let surface: React.ReactNode;
	if (Platform.OS === "web") {
		surface = React.createElement("iframe", {
			ref: iframeRef,
			srcDoc: MAP_HTML,
			onLoad,
			style: { border: 0, width: "100%", height: "100%" },
			title: "Mission map",
		});
	} else {
		// Required here, not imported at the top, so the web bundle never loads the native-only module.
		const { WebView } = require("react-native-webview");
		surface = (
			<WebView
				ref={webviewRef}
				source={{ html: MAP_HTML, baseUrl: "https://cacaoguard.local/" }}
				originWhitelist={["*"]}
				onLoadEnd={onLoad}
				onMessage={(e: any) => {
					try {
						const msg = JSON.parse(e.nativeEvent.data);
						if (msg && msg.cacaoguardMission) onEventRef.current(msg);
					} catch {}
				}}
				javaScriptEnabled
				nestedScrollEnabled
				setSupportMultipleWindows={false}
				style={{ flex: 1, backgroundColor: colors.primaryDark }}
			/>
		);
	}
	return <View style={[styles.frame, { height }]}>{surface}</View>;
}

const styles = StyleSheet.create({
	frame: { borderRadius: 16, overflow: "hidden", backgroundColor: colors.primaryDark },
});
