// CacaoGuard web app: dashboard, live view over /ws/live, scan history and a findings map + mission planner.
// Several drones: the header picks which one the Live and Map tabs show (?drone=<id> on the drone's routes).
// Uses the same backend API as the mobile app (Cacaoguard_Frontend/src/services/api.ts).
(() => {
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const fmtTime = (t) => new Date(t * 1000).toLocaleString();
  const fmtPct = (n, d) => (d ? Math.round((n / d) * 100) + "%" : "–");
  const snapUrl = (n) => "/snapshots/" + encodeURIComponent(n);
  const tag = (healthy) => `<span class="tag ${healthy ? "h" : "u"}">${healthy ? "healthy" : "unhealthy"}</span>`;
  const plural = (n, w) => `${n} ${w}${n === 1 ? "" : "s"}`;

  async function api(path, opts = {}) {
    const r = await fetch(path, { headers: { "Content-Type": "application/json" }, ...opts });
    const body = await r.json().catch(() => ({}));
    if (r.status === 401 && !path.startsWith("/auth/")) showLogin("Your sign-in ended. Sign in again.");
    if (!r.ok) throw new Error(body.detail || "HTTP " + r.status);
    return body;
  }

  // ---------- sign-in (session cookie set by /auth/login) ----------
  let me = null, authOn = true;
  const ROLES = ["viewer", "farmer", "operator", "admin", "superadmin"];
  const LEVEL = { viewer: 0, farmer: 0, operator: 1, admin: 2, superadmin: 3 };
  const role = () => (me ? me.role : "viewer");
  const isOperator = () => LEVEL[role()] >= 1;
  // admins manage viewer/farmer/operator accounts; superadmins manage every account
  const assignable = () => ROLES.filter((r) => role() === "superadmin" || (role() === "admin" && LEVEL[r] < 2));

  function setUser(user, auth) {
    me = user; authOn = auth !== false;
    document.body.classList.toggle("watch-only", (LEVEL[user.role] ?? 0) < 1);
    document.body.classList.toggle("is-admin", (LEVEL[user.role] ?? 0) >= 2);
    $("userName").textContent = user.username;
    $("userRole").textContent = user.role;
    $("userMenu").hidden = !authOn;
  }

  function showLogin(msg) {
    if (!$("login").hidden) return;
    me = null;
    if (ws) { ws.onclose = null; ws.close(); ws = null; }
    $("userMenu").hidden = true;
    $("login").hidden = false;
    $("lError").textContent = msg || "";
    $("lPass").value = "";
    setTimeout(() => ($("lUser").value ? $("lPass") : $("lUser")).focus(), 50);
  }

  $("loginForm").onsubmit = async (e) => {
    e.preventDefault();
    $("lSubmit").disabled = true;
    $("lError").textContent = "";
    try {
      const r = await api("/auth/login", { method: "POST", body: JSON.stringify({ username: $("lUser").value.trim(), password: $("lPass").value }) });
      setUser(r.user, r.auth);
      $("login").hidden = true;
      $("lPass").value = "";
      startSession();
    } catch (err) {
      $("lError").textContent = err.message;
      $("lPass").select();
    } finally { $("lSubmit").disabled = false; }
  };

  async function boot() {
    try {
      const r = await api("/auth/me");
      setUser(r.user, r.auth);
      startSession();
    } catch (e) {
      showLogin(/sign in/i.test(e.message) ? "" : e.message);
    }
  }

  // user menu
  $("userBtn").onclick = (e) => {
    e.stopPropagation();
    const open = $("userDrop").hidden;
    $("userDrop").hidden = !open;
    $("userBtn").setAttribute("aria-expanded", open);
  };
  document.addEventListener("click", () => { $("userDrop").hidden = true; $("userBtn").setAttribute("aria-expanded", false); });
  document.querySelectorAll("dialog [data-close]").forEach((b) => (b.onclick = () => b.closest("dialog").close()));

  $("miLogout").onclick = async () => {
    await api("/auth/logout", { method: "POST" }).catch(() => {});
    showLogin("You signed out.");
  };

  $("miPassword").onclick = () => {
    ["pwCur", "pwNew", "pwNew2"].forEach((id) => ($(id).value = ""));
    $("pwMsg").textContent = "";
    $("dlgPassword").showModal();
  };
  $("pwForm").onsubmit = async (e) => {
    e.preventDefault();
    const msg = $("pwMsg");
    if ($("pwNew").value !== $("pwNew2").value) { msg.textContent = "The new passwords differ."; msg.className = "result-msg err"; return; }
    try {
      await api("/auth/password", { method: "POST", body: JSON.stringify({ current: $("pwCur").value, new: $("pwNew").value }) });
      msg.textContent = "Password changed."; msg.className = "result-msg ok";
      setTimeout(() => $("dlgPassword").close(), 900);
    } catch (err) { msg.textContent = err.message; msg.className = "result-msg err"; }
  };

  // users (admin)
  function usersMsg(text, ok) { $("usersMsg").textContent = text; $("usersMsg").className = "result-msg " + (ok ? "ok" : "err"); }
  async function loadUsers() {
    let list;
    try { list = await api("/users"); } catch (e) { usersMsg(e.message, false); return; }
    const roles = assignable();
    $("userRows").innerHTML = list.map((u) => `<tr data-id="${u.id}">
      <td><b>${esc(u.username)}</b>${me && u.id === me.id ? ' <span class="muted">(you)</span>' : ""}</td>
      <td>${u.can_manage ? `<select data-role aria-label="Role of ${esc(u.username)}">${roles.map((r) => `<option ${r === u.role ? "selected" : ""}>${r}</option>`).join("")}</select>` : `<span class="role-tag">${esc(u.role)}</span>`}</td>
      <td class="muted">${u.last_login ? fmtTime(u.last_login) : "never"}</td>
      <td>${u.can_manage ? '<button data-reset>Reset password</button><button class="rm" data-rm>Remove</button>'
        : `<span class="muted">${me && u.id === me.id ? "change yours in the menu" : "superadmin only"}</span>`}</td></tr>`).join("");
    $("userRows").querySelectorAll("tr").forEach((tr) => {
      const id = +tr.dataset.id, name = tr.querySelector("b").textContent;
      if (!tr.querySelector("[data-role]")) return;
      tr.querySelector("[data-role]").onchange = async (e) => {
        try { await api("/users/" + id, { method: "PATCH", body: JSON.stringify({ role: e.target.value }) }); usersMsg(`${name} is now ${e.target.value}.`, true); }
        catch (err) { usersMsg(err.message, false); }
        loadUsers();
      };
      tr.querySelector("[data-reset]").onclick = async () => {
        const pw = prompt(`New password for ${name} (at least 8 characters). They are signed out everywhere.`);
        if (!pw) return;
        try { await api("/users/" + id, { method: "PATCH", body: JSON.stringify({ password: pw }) }); usersMsg(`Password of ${name} changed.`, true); }
        catch (err) { usersMsg(err.message, false); }
      };
      const rm = tr.querySelector("[data-rm]");
      if (rm) rm.onclick = async () => {
        if (!confirm(`Remove the account ${name}?`)) return;
        try { await api("/users/" + id, { method: "DELETE" }); usersMsg(`Removed ${name}.`, true); }
        catch (err) { usersMsg(err.message, false); }
        loadUsers();
      };
    });
  }
  $("miUsers").onclick = () => {
    $("usersMsg").textContent = "";
    $("nuRole").innerHTML = assignable().map((r) => `<option ${r === "operator" ? "selected" : ""}>${r}</option>`).join("");
    $("dlgUsers").showModal(); loadUsers();
  };
  $("addUserForm").onsubmit = async (e) => {
    e.preventDefault();
    try {
      const u = await api("/users", { method: "POST", body: JSON.stringify({ username: $("nuName").value.trim(), password: $("nuPass").value, role: $("nuRole").value }) });
      usersMsg(`Added ${u.username} (${u.role}).`, true);
      $("nuName").value = ""; $("nuPass").value = "";
      loadUsers();
    } catch (err) { usersMsg(err.message, false); }
  };


  // ---------- drones ----------
  let drones = [], droneId = null, editingDrone = null;
  const DRONE_KEY = "cacaoguard.drone";
  const dq = (sep = "?") => (droneId != null ? `${sep}drone=${droneId}` : "");
  const droneName = () => (drones.find((d) => d.id === droneId) || {}).name || "the drone";

  async function startSession() {
    await loadDrones();
    connect();
    showTab(currentTab());
  }

  async function loadDrones() {
    try { drones = await api("/drones"); } catch (e) { return; }
    if (!drones.some((d) => d.id === droneId)) {
      const saved = +localStorage.getItem(DRONE_KEY);
      droneId = drones.some((d) => d.id === saved) ? saved : drones.length ? drones[0].id : null;
      plan = loadPlan(); renderPlan();
    }
    const opts = drones.map((d) => `<option value="${d.id}">${esc(d.name)}</option>`).join("");
    $("droneSel").innerHTML = opts;
    $("droneSel").value = droneId;
    const keep = $("scanDrone").value;
    $("scanDrone").innerHTML = '<option value="">All drones</option>' + opts;
    $("scanDrone").value = drones.some((d) => String(d.id) === keep) ? keep : "";
    renderFleet();
    drawOtherDrones();
    if ($("dlgDrones").open) renderDroneRows();
  }
  // the fleet card and the other drones on the map stay current while those tabs are open
  setInterval(() => { if (me && ($("tab-dash").classList.contains("active") || $("tab-map").classList.contains("active") || $("dlgDrones").open)) loadDrones(); }, 3000);

  function droneLine(d) {
    const t = d.telemetry || {};
    return [d.video_live ? "camera live" : "no video",
      t.pi_reachable ? (t.link ? `${t.mode || "?"}${t.armed ? " · armed" : ""}` : "Pi OK, no flight controller") : "Pi offline",
      t.battery_percent != null ? `battery ${t.battery_percent}%` : t.voltage != null ? t.voltage.toFixed(1) + " V" : null,
      d.scan ? `scan #${d.scan.id}: ${plural(d.scan.totals.findings, "pod")}` : null].filter(Boolean).join(" · ");
  }
  function renderFleet() {
    $("dFleet").innerHTML = drones.length ? drones.map((d) => {
      const t = d.telemetry || {};
      const state = d.video_live && t.link ? "on" : d.video_live || t.pi_reachable ? "warn" : "";
      return `<div class="fleet-row ${d.id === droneId ? "sel" : ""}" data-id="${d.id}" title="Open ${esc(d.name)} on the Live tab">
        <span class="dot2 ${state}"></span><b>${esc(d.name)}</b><span>${d.scan ? '<span class="tag u">recording</span>' : ""}</span>
        <small>${esc(droneLine(d))}</small></div>`;
    }).join("") : '<p class="muted">No drones.</p>';
    $("dFleet").querySelectorAll("[data-id]").forEach((el) => (el.onclick = () => { selectDrone(+el.dataset.id); showTab("live"); }));
  }

  $("droneSel").onchange = () => selectDrone(+$("droneSel").value);
  function selectDrone(id) {
    if (id === droneId) return;
    droneId = id;
    localStorage.setItem(DRONE_KEY, id);
    $("droneSel").value = id;
    renderFleet();
    resetLive();
    if (ws) { ws.onclose = null; ws.close(); ws = null; }
    connect();
    if ($("tab-map").classList.contains("active")) pollMission();
    drawOtherDrones();
  }

  // a different drone: forget everything shown for the last one
  function resetLive() {
    $("frame").removeAttribute("src"); $("sideFrame").removeAttribute("src");
    $("novideo").hidden = false; $("novideo").textContent = "Connecting to " + droneName() + "…";
    $("sideNoVideo").hidden = false; $("sideNoVideo").textContent = $("novideo").textContent;
    $("sideLive").hidden = true; $("frameStatus").hidden = true;
    $("dets").innerHTML = '<p class="muted">No pods detected.</p>';
    $("feed").innerHTML = '<p class="muted">Start a scan to record pods with their GPS position.</p>';
    activeScan = null;
    trailPts.length = 0; lastTelem = {}; lastMission = {}; onboardKey = ""; centeredOnce = false;
    if (droneMarker) { droneMarker.remove(); droneMarker = null; }
    if (rangeCircle) { rangeCircle.remove(); rangeCircle = null; }
    if (trail) trail.setLatLngs([]);
    if (onboardLayer) onboardLayer.clearLayers();
    plan = loadPlan();
    renderPlan(); renderChecks(); renderFlightState();
    $("mResult").textContent = "";
  }

  // ----- Drones dialog (admins) -----
  function dronesMsg(text, ok) { $("dronesMsg").textContent = text; $("dronesMsg").className = "result-msg " + (ok ? "ok" : "err"); }
  function openDrones() { $("dronesMsg").textContent = ""; resetDroneForm(); $("dlgDrones").showModal(); loadDrones().then(renderDroneRows); }
  $("miDrones").onclick = openDrones;
  $("dManage").onclick = openDrones;
  function renderDroneRows() {
    $("droneRows").innerHTML = drones.map((d) => `<tr data-id="${d.id}">
      <td><b>${esc(d.name)}</b></td>
      <td class="muted">${esc(d.pi_url || "–")}${d.source !== "pi" ? " · test video" : ""}${d.has_key ? "" : ' · <span style="color:var(--bad)">no key</span>'}</td>
      <td class="muted">${esc(droneLine(d))}</td>
      <td><button data-edit>Edit</button><button class="rm" data-rm>Remove</button></td></tr>`).join("");
    $("droneRows").querySelectorAll("tr").forEach((tr) => {
      const d = drones.find((x) => x.id === +tr.dataset.id);
      tr.querySelector("[data-edit]").onclick = () => {
        editingDrone = d.id;
        $("dfTitle").textContent = "Edit " + d.name;
        $("dfName").value = d.name; $("dfUrl").value = d.pi_url; $("dfKey").value = "";
        $("dfKey").placeholder = d.has_key ? "leave blank to keep the current key" : "from the Pi's access_key file";
        $("dfSource").value = d.source === "pi" ? "" : d.source;
        $("dfSave").textContent = "Save"; $("dfCancel").hidden = false;
        $("dfName").focus();
      };
      tr.querySelector("[data-rm]").onclick = async () => {
        if (!confirm(`Remove ${d.name}? Its running scan stops. Its past scans stay in the history.`)) return;
        try { await api("/drones/" + d.id, { method: "DELETE" }); dronesMsg(`Removed ${d.name}.`, true); }
        catch (err) { dronesMsg(err.message, false); }
        await loadDrones(); renderDroneRows();
      };
    });
  }
  function resetDroneForm() {
    editingDrone = null;
    $("dfTitle").textContent = "Add a drone";
    ["dfName", "dfUrl", "dfKey", "dfSource"].forEach((id) => ($(id).value = ""));
    $("dfKey").placeholder = "from the Pi's access_key file";
    $("dfSave").textContent = "Add drone"; $("dfCancel").hidden = true;
  }
  $("dfCancel").onclick = resetDroneForm;
  $("droneForm").onsubmit = async (e) => {
    e.preventDefault();
    const body = { name: $("dfName").value.trim(), pi_url: $("dfUrl").value.trim(), source: $("dfSource").value.trim() || "pi" };
    if ($("dfKey").value.trim() || editingDrone == null) body.pi_key = $("dfKey").value.trim();
    try {
      const d = editingDrone == null
        ? await api("/drones", { method: "POST", body: JSON.stringify(body) })
        : await api("/drones/" + editingDrone, { method: "PATCH", body: JSON.stringify(body) });
      dronesMsg(editingDrone == null ? `Added ${d.name}. Pick it in the header to watch it.` : `Saved ${d.name}; it reconnects with the new settings.`, true);
      resetDroneForm();
      await loadDrones(); renderDroneRows();
    } catch (err) { dronesMsg(err.message, false); }
  };

  // ---------- tabs ----------
  const tabs = document.querySelectorAll("nav button");
  tabs.forEach((b) => b.addEventListener("click", () => showTab(b.dataset.tab)));
  function showTab(name) {
    tabs.forEach((b) => b.setAttribute("aria-selected", b.dataset.tab === name));
    document.querySelectorAll(".tab").forEach((s) => s.classList.toggle("active", s.id === "tab-" + name));
    history.replaceState(null, "", "#" + name);
    if (name === "dash") loadDashboard();
    if (name === "scans") loadScans();
    if (name === "map") { if ($("frame").src && $("novideo").hidden) $("sideFrame").src = $("frame").src; openMap(); }
  }

  // ---------- modal ----------
  const modal = $("modal");
  function showImage(src) { modal.querySelector("img").src = src; modal.hidden = false; }
  modal.addEventListener("click", () => (modal.hidden = true));
  document.addEventListener("keydown", (e) => e.key === "Escape" && (modal.hidden = true));

  // ---------- dashboard ----------
  $("dRefresh").onclick = () => loadDashboard();
  async function loadDashboard() {
    let list;
    try { list = await api("/scans"); }
    catch (e) { $("dRecent").innerHTML = `<p class="muted">${esc(e.message)}</p>`; return; }
    const sum = (k) => list.reduce((a, s) => a + s[k], 0);
    const findings = sum("findings"), healthy = sum("healthy"), unhealthy = sum("unhealthy");
    const dayAgo = Date.now() / 1000 - 86400;
    $("dScans").textContent = list.length;
    $("dScansSub").textContent = `${list.filter((s) => s.started > dayAgo).length} in the last 24 h`;
    $("dFindings").textContent = findings;
    $("dUnhealthy").textContent = unhealthy;
    $("dUnhealthySub").textContent = findings ? fmtPct(unhealthy, findings) + " of all pods" : "no pods yet";
    $("dHealth").textContent = fmtPct(healthy, findings);

    const recent = list.slice(0, 10);
    $("dRecent").innerHTML = recent.length ? recent.map((s) => `
      <div class="bar-row" data-id="${s.id}">
        <span><b>${esc(s.farm || "Scan #" + s.id)}</b>${s.active ? ' <span class="tag u">recording</span>' : ""}<br><small>#${s.id} · ${esc(s.drone_name)} · ${fmtTime(s.started)}</small></span>
        <span class="num">${s.findings} pods<br><small>${fmtPct(s.healthy, s.findings)} healthy</small></span>
        <div class="hbar" title="${s.healthy} healthy, ${s.unhealthy} unhealthy">
          ${s.findings ? `<i class="h" style="width:${(s.healthy / s.findings) * 100}%"></i><i class="u" style="width:${(s.unhealthy / s.findings) * 100}%"></i>` : ""}
        </div>
      </div>`).join("") : '<p class="muted">No scans yet. Start one on the Live tab.</p>';
    $("dRecent").querySelectorAll("[data-id]").forEach((el) => (el.onclick = () => { showTab("scans"); openScan(+el.dataset.id); }));

    const latest = list.find((s) => s.findings > 0);
    if (!latest) { $("dClasses").innerHTML = '<p class="muted">No pods recorded yet.</p>'; return; }
    try {
      const s = await api("/scans/" + latest.id);
      const healthyOf = {};
      s.findings.forEach((f) => (healthyOf[f.cls] = f.healthy));
      const rows = Object.entries(s.totals.by_class).sort((a, b) => b[1] - a[1]);
      const max = Math.max(...rows.map((r) => r[1]));
      $("dClasses").innerHTML = `<small class="muted">${esc(s.farm || "Scan #" + s.id)} · ${fmtTime(s.started)}</small>` + rows.map(([cls, n]) =>
        `<div><span>${esc(cls)}</span><b>${n}</b><i style="width:${(n / max) * 100}%;background:var(${healthyOf[cls] ? "--ok" : "--bad"})"></i></div>`).join("");
    } catch (e) { $("dClasses").innerHTML = `<p class="muted">${esc(e.message)}</p>`; }
  }

  // ---------- live ----------
  let ws, lastMsg = 0, activeScan = null;
  function connect() {
    ws = new WebSocket((location.protocol === "https:" ? "wss://" : "ws://") + location.host + "/ws/live" + dq());
    ws.onmessage = (e) => { lastMsg = Date.now(); onMessage(JSON.parse(e.data)); };
    ws.onclose = (e) => {
      if (e.code === 4401) { showLogin("Your sign-in ended. Sign in again."); return; }
      if (e.code === 4404) { droneId = null; loadDrones().then(() => { resetLive(); connect(); }); return; }   // drone was removed
      setConn(false, "server offline"); setTimeout(() => me && connect(), 1500);
    };
    ws.onerror = () => ws.close();
  }
  setInterval(() => { if (lastMsg && Date.now() - lastMsg > 4000) setConn(false, "no data"); }, 1000);
  function setConn(ok, text) { const c = $("conn"); c.textContent = text; c.className = "pill " + (ok ? "ok" : "bad"); }

  function onMessage(m) {
    if (m.drone && m.drone.id !== droneId) return;   // left over from the drone shown before
    if (m.type === "removed") {                      // an admin removed this drone: show another one
      if (ws) { ws.onclose = null; ws.close(); ws = null; }
      droneId = null;
      loadDrones().then(() => { resetLive(); connect(); });
      return;
    }
    const st = m.status || {};
    setConn(!!st.video_live, st.video_live ? "camera live" : "no video");
    if (m.type === "frame" && m.frame) {
      $("frame").src = "data:image/jpeg;base64," + m.frame;
      $("novideo").hidden = true;
      if ($("tab-map").classList.contains("active")) $("sideFrame").src = $("frame").src;
      $("sideNoVideo").hidden = true;
      $("sideLive").hidden = false;
      showDetections(m.detections || [], m.frame_status);
      if (m.new_findings) m.new_findings.forEach(addFinding);
    } else if (!st.video_live) {
      const why = st.video_error || "Waiting for the drone camera…";
      $("novideo").hidden = false; $("novideo").textContent = why;
      $("sideNoVideo").hidden = false; $("sideNoVideo").textContent = why;
      $("sideLive").hidden = true; $("frameStatus").hidden = true;
      $("sideFrame").removeAttribute("src");
    }
    $("vstat").textContent = st.video_live
      ? `${m.width ? m.width + "×" + m.height + " · " : ""}analysed ${st.fps} fps · ${st.infer_ms} ms · ${st.model_loaded ? "model loaded" : "no model"}`
      : "–";
    const t = m.telemetry || {};
    showTelemetry(t);
    $("dModel").textContent = st.model_loaded ? `Detection model: ${plural((st.classes || []).length, "class")}, shared by every drone.` : "Detection model not loaded.";
    onTelemetry(t);
    showScan(m.scan);
    showWarnings(st);
  }

  function showDetections(dets, status) {
    const fs = $("frameStatus");
    fs.hidden = status === "none" || !status;
    fs.className = "frame-status " + status;
    fs.textContent = status === "unhealthy" ? "Unhealthy pod in view" : "Healthy";
    $("dets").innerHTML = dets.length
      ? dets.slice().sort((a, b) => b.conf - a.conf).map((d) =>
          `<div class="det">${tag(d.healthy)}<span>${esc(d.cls)}</span><span class="conf">${(d.conf * 100).toFixed(0)}%</span></div>`).join("")
      : '<p class="muted">No pods detected.</p>';
    const u = dets.filter((d) => !d.healthy).length;
    $("sideInfo").textContent = dets.length ? `${plural(dets.length, "pod")} · ${u} unhealthy` : "no pods in view";
  }

  function showTelemetry(t) {
    $("tLink").textContent = t.pi_reachable ? (t.link ? "flight controller OK" : "Pi OK, no FC link") : "Pi telemetry off";
    $("tGps").textContent = t.fix != null ? `fix ${t.fix} · ${t.sats ?? 0} sats` : "–";
    $("tPos").textContent = t.lat != null ? `${t.lat.toFixed(6)}, ${t.lon.toFixed(6)}` : "–";
    $("tAlt").textContent = t.alt != null ? t.alt.toFixed(1) + " m" : "–";
    $("tMode").textContent = t.mode ? t.mode + (t.armed ? " · armed" : "") : "–";
    $("tBatt").textContent = t.voltage != null ? t.voltage.toFixed(1) + " V" + (t.battery_percent != null ? ` · ${t.battery_percent}%` : "") : "–";
  }

  function showScan(s) {
    const running = !!s;
    if (running && activeScan !== s.id) $("feed").innerHTML = '<p class="muted">No unhealthy pods yet.</p>';
    activeScan = running ? s.id : null;
    $("scanIdle").hidden = running;
    $("scanRunning").hidden = !running;
    if (!running) return;
    $("scanId").textContent = s.id;
    $("sFindings").textContent = s.totals.findings;
    $("sHealthy").textContent = s.totals.healthy;
    $("sUnhealthy").textContent = s.totals.unhealthy;
  }

  function addFinding(f) {
    if (f.healthy || !f.snapshot) return;   // only unhealthy pods have a snapshot
    const feed = $("feed");
    feed.querySelector("p")?.remove();
    const el = document.createElement("div");
    el.className = "finding";
    el.innerHTML = `<img src="${snapUrl(f.snapshot)}" alt="">
      <div><b>${esc(f.cls)}</b> ${(f.conf * 100).toFixed(0)}%<br>
      <span class="muted">${f.lat != null ? f.lat.toFixed(5) + ", " + f.lon.toFixed(5) : "no GPS"}</span></div>`;
    el.onclick = () => showImage(snapUrl(f.snapshot));
    feed.prepend(el);
    while (feed.children.length > 30) feed.lastChild.remove();
  }

  function showWarnings(st) {
    const w = [st.model_error, st.video_live ? null : st.video_error, st.telemetry_error].filter(Boolean);
    $("warnings").innerHTML = w.map((x) => `<div>⚠ ${esc(x)}</div>`).join("");
  }

  $("startScan").onclick = async () => {
    try { await api("/scans", { method: "POST", body: JSON.stringify({ farm: $("farm").value, drone: droneId }) }); }
    catch (e) { alert("Could not start the scan: " + e.message); }
  };
  $("stopScan").onclick = async () => {
    if (activeScan == null) return;
    try {
      const id = activeScan;
      await api(`/scans/${id}/stop`, { method: "POST" });
      showTab("scans"); openScan(id);
    } catch (e) { alert("Could not stop the scan: " + e.message); }
  };

  // ---------- scans ----------
  let selectedScan = null, scanFilter = "all", lastScan = null;
  $("refreshScans").onclick = loadScans;
  $("scanDrone").onchange = loadScans;
  const scanTitle = (s) => (s.farm ? esc(s.farm) : "Scan #" + s.id) + (s.active ? " · recording" : "");

  async function loadScans() {
    let list;
    try { list = await api("/scans" + ($("scanDrone").value ? "?drone=" + $("scanDrone").value : "")); } catch (e) { $("scanList").innerHTML = `<li class="muted">${esc(e.message)}</li>`; return []; }
    $("scanList").innerHTML = list.length ? list.map((s) =>
      `<li data-id="${s.id}" class="${s.id === selectedScan ? "sel" : ""}">${scanTitle(s)}
        <small>#${s.id} · ${esc(s.drone_name)} · ${fmtTime(s.started)} · ${plural(s.findings, "pod")} · ${s.unhealthy} unhealthy</small></li>`).join("")
      : '<li class="muted">No scans yet. Start one on the Live tab.</li>';
    $("scanList").querySelectorAll("li[data-id]").forEach((li) => (li.onclick = () => openScan(+li.dataset.id)));
    return list;
  }

  async function openScan(id) {
    selectedScan = id;
    $("scanList").querySelectorAll("li").forEach((li) => li.classList.toggle("sel", +li.dataset.id === id));
    try { lastScan = await api("/scans/" + id); } catch (e) { $("scanDetail").innerHTML = `<p class="muted">${esc(e.message)}</p>`; return; }
    renderScan();
  }

  function renderScan() {
    const s = lastScan, t = s.totals;
    const dur = ((s.ended || Date.now() / 1000) - s.started) / 60;
    const geo = s.findings.filter((f) => f.lat != null).length;
    const rows = s.findings.filter((f) => scanFilter === "all" || (scanFilter === "unhealthy") !== f.healthy).slice().reverse();
    $("scanDetail").innerHTML = `
      <div class="label">${scanTitle(s)}</div>
      <div class="muted">#${s.id} · ${esc(s.drone_name)} · ${fmtTime(s.started)} · ${dur.toFixed(1)} min${s.active ? " · still recording" : ""}</div>
      <div class="summary">
        <span class="tag n">${plural(t.findings, "pod")}</span>
        <span class="tag h">${t.healthy} healthy</span>
        <span class="tag u">${t.unhealthy} unhealthy</span>
        <span class="tag n">${fmtPct(t.healthy, t.findings)} healthy</span>
        <span class="tag n">${geo} geotagged</span>
        ${Object.entries(t.by_class).map(([k, v]) => `<span class="tag n">${esc(k)}: ${v}</span>`).join("")}
      </div>
      <div class="actions">
        <button id="csv">Download CSV</button>
        <button id="showOnMap">Show on map</button>
        <span class="filter">${["all", "unhealthy", "healthy"].map((f) => `<button data-f="${f}" class="${f === scanFilter ? "on" : ""}">${f}</button>`).join("")}</span>
      </div>
      ${rows.length ? `<table><thead><tr><th></th><th>Time</th><th>Class</th><th>Confidence</th><th>Status</th><th>Position</th></tr></thead><tbody>
        ${rows.map((f) => `<tr>
          <td>${f.snapshot ? `<img src="${snapUrl(f.snapshot)}" data-src="${snapUrl(f.snapshot)}" alt="">` : ""}</td>
          <td>${new Date(f.t * 1000).toLocaleTimeString()}</td>
          <td>${esc(f.cls)}</td><td>${(f.conf * 100).toFixed(0)}%</td>
          <td>${tag(f.healthy)}</td>
          <td>${f.lat != null ? `${f.lat.toFixed(6)}, ${f.lon.toFixed(6)}` : '<span class="muted">no GPS</span>'}</td></tr>`).join("")}
        </tbody></table>` : '<p class="muted">No pods match.</p>'}`;
    $("scanDetail").querySelectorAll("img[data-src]").forEach((img) => (img.onclick = () => showImage(img.dataset.src)));
    $("scanDetail").querySelectorAll("[data-f]").forEach((b) => (b.onclick = () => { scanFilter = b.dataset.f; renderScan(); }));
    $("showOnMap").onclick = () => { mapScanId = s.id; showTab("map"); };
    $("csv").onclick = () => downloadCsv(s);
  }

  function downloadCsv(s) {
    const q = (v) => (v == null ? "" : /[",\n]/.test(String(v)) ? `"${String(v).replace(/"/g, '""')}"` : v);
    const lines = [["scan", "drone", "farm", "time", "class", "confidence", "healthy", "lat", "lon", "alt_m", "snapshot"].join(",")];
    s.findings.forEach((f) => lines.push([s.id, s.drone_name, s.farm, new Date(f.t * 1000).toISOString(), f.cls, f.conf.toFixed(3), f.healthy ? "yes" : "no",
      f.lat, f.lon, f.alt != null ? f.alt.toFixed(1) : null, f.snapshot ? location.origin + snapUrl(f.snapshot) : null].map(q).join(",")));
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([lines.join("\n") + "\n"], { type: "text/csv" }));
    a.download = `cacaoguard-scan-${s.id}.csv`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  // ---------- map: drone, findings overlay and waypoint mission planner ----------
  let map, findingsLayer, planLayer, onboardLayer, othersLayer, droneMarker, trail, rangeCircle, mapScanId = null;
  let lastTelem = {}, lastMission = {}, centeredOnce = false, missionTimer = null;
  const trailPts = [];
  // each drone keeps its own plan in this browser (the first drone also finds a plan saved before drones existed)
  const planKey = () => "cacaoguard.plan" + (droneId != null ? "." + droneId : "");
  let plan = loadPlan();

  function loadPlan() {
    try {
      let raw = localStorage.getItem(planKey());
      if (raw == null && drones.length && droneId === drones[0].id) raw = localStorage.getItem("cacaoguard.plan");
      const p = JSON.parse(raw);
      if (p && Array.isArray(p.waypoints)) {
        ["alt", "speed", "hold", "end"].forEach((k) => p[k] != null && ($("m" + k[0].toUpperCase() + k.slice(1)).value = p[k]));
        return p;
      }
    } catch (e) { /* ignore */ }
    return { waypoints: [] };
  }
  function savePlan() {
    plan.alt = +$("mAlt").value; plan.speed = +$("mSpeed").value; plan.hold = +$("mHold").value; plan.end = $("mEnd").value;
    localStorage.setItem(planKey(), JSON.stringify(plan));
  }
  // changing the default altitude/hold also changes every waypoint that still had the old default
  [["mAlt", "alt"], ["mHold", "hold"]].forEach(([id, k]) => {
    let prev = +$(id).value;
    $(id).addEventListener("focus", () => (prev = +$(id).value));
    $(id).addEventListener("change", () => {
      const v = +$(id).value;
      plan.waypoints.forEach((w) => { if (+w[k] === prev) w[k] = v; });
      prev = v;
    });
  });
  ["mAlt", "mSpeed", "mHold", "mEnd"].forEach((id) => $(id).addEventListener("change", () => { savePlan(); renderPlan(); }));

  function dist(a, b) {
    const R = 6371000, toR = Math.PI / 180;
    const dLat = (b.lat - a.lat) * toR, dLon = (b.lon - a.lon) * toR;
    const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * toR) * Math.cos(b.lat * toR) * Math.sin(dLon / 2) ** 2;
    return 2 * R * Math.asin(Math.sqrt(h));
  }
  const limits = () => lastMission.limits || {};
  const dronePos = () => (lastTelem.lat != null && lastTelem.lon != null ? { lat: lastTelem.lat, lon: lastTelem.lon } : null);
  const tooFar = (w) => { const d = dronePos(), m = limits().max_dist; return d && m ? dist(d, w) > m : false; };

  // the backend's WebSocket carries telemetry but not the mission state: poll /mission while the map is open
  async function pollMission() {
    try { onMission(await api("/mission" + dq())); } catch (e) { onMission({ pi_reachable: false, error: e.message }); }
  }

  let saveTimer = null;
  async function saveArea() {
    if (!map) return;
    const b = map.getBounds(), z = map.getZoom();
    try {
      const r = await api("/tiles/prefetch", { method: "POST", body: JSON.stringify({
        south: b.getSouth(), west: b.getWest(), north: b.getNorth(), east: b.getEast(),
        zmin: Math.max(12, Math.min(z, 19) - 4), zmax: 19 }) });
      $("mapNote").textContent = `Saving ${r.total} map tiles for offline use…`;
      clearInterval(saveTimer);
      saveTimer = setInterval(async () => {
        const s = await api("/tiles/status").catch(() => null);
        if (!s) return;
        const j = s.job;
        if (j.running) { $("mapNote").textContent = `Saving map for offline use: ${j.done} / ${j.total} tiles…`; return; }
        clearInterval(saveTimer);
        $("mapNote").textContent = j.error ? `Map saving stopped: ${j.error}`
          : `This area works offline now (${s.tiles} tiles saved in total, ${s.mb} MB).`;
      }, 1000);
    } catch (e) { $("mapNote").textContent = e.message; }
  }

  function openMap() {
    if (!missionTimer) { pollMission(); missionTimer = setInterval(() => $("tab-map").classList.contains("active") && pollMission(), 2000); }
    if (!window.L) { $("mapNote").textContent = "The map library could not load (no internet). Plan missions on the Pi's mission-control page instead."; return; }
    if (!map) {
      map = L.map("map", { zoomControl: true }).setView([8.48, 124.65], 15);
      // tiles come through this server, which keeps a copy of every tile so the map also works offline
      const tiles = L.tileLayer("/tiles/{z}/{x}/{y}.jpg",
        { maxZoom: 21, maxNativeZoom: 19, attribution: "Imagery © Esri" }).addTo(map);
      tiles.on("tileerror", () => ($("mapNote").textContent =
        "Some imagery here isn't saved for offline use yet. With internet, open this area once or press \"Save area for offline\". Waypoints and the drone still work."));
      findingsLayer = L.layerGroup().addTo(map);
      onboardLayer = L.layerGroup().addTo(map);
      othersLayer = L.layerGroup().addTo(map);
      planLayer = L.layerGroup().addTo(map);
      trail = L.polyline([], { color: "#f2c48d", weight: 2, opacity: 0.8 }).addTo(map);
      map.on("click", (e) => addWaypoint(e.latlng.lat, e.latlng.lng));
      $("mapScan").onchange = () => { mapScanId = $("mapScan").value ? +$("mapScan").value : null; drawScan(mapScanId); };
      renderPlan();
      if (plan.waypoints.length) map.fitBounds(L.latLngBounds(plan.waypoints.map((w) => [w.lat, w.lon])).pad(0.4), { maxZoom: 19 });
    }
    setTimeout(() => map.invalidateSize(), 50);
    updateDrone();
    renderOnboard();
    drawOtherDrones();
    refreshScanOptions();
  }

  // the other drones, grey, so their flights are in view when planning this one
  function drawOtherDrones() {
    if (!othersLayer) return;
    othersLayer.clearLayers();
    drones.filter((d) => d.id !== droneId && d.telemetry && d.telemetry.lat != null && d.telemetry.lon != null).forEach((d) => {
      const t = d.telemetry;
      L.marker([t.lat, t.lon], { zIndexOffset: 500, bubblingMouseEvents: false,
        icon: L.divIcon({ className: "", iconSize: [80, 22], iconAnchor: [10, 11],
          html: `<div class="other-drone"><b style="transform:rotate(${t.heading || 0}deg)">▲</b> ${esc(d.name)}</div>` }) })
        .bindTooltip(`${esc(d.name)}: ${esc(droneLine(d))}. Click to switch to it.`)
        .on("click", () => selectDrone(d.id))
        .addTo(othersLayer);
    });
  }

  async function refreshScanOptions() {
    let list = [];
    try { list = await api("/scans"); } catch (e) { return; }
    $("mapScan").innerHTML = '<option value="">none</option>' + list.map((s) =>
      `<option value="${s.id}">#${s.id} ${esc(s.farm || "")} · ${esc(s.drone_name)} · ${fmtTime(s.started)} · ${plural(s.findings, "pod")}</option>`).join("");
    if (mapScanId != null && list.some((s) => s.id === mapScanId)) { $("mapScan").value = mapScanId; drawScan(mapScanId); }
    else { mapScanId = null; findingsLayer.clearLayers(); }
  }

  async function drawScan(id) {
    findingsLayer.clearLayers();
    if (id == null) return;
    const s = await api("/scans/" + id);
    const pts = s.findings.filter((f) => f.lat != null);
    pts.forEach((f) => {
      L.circleMarker([f.lat, f.lon], { radius: f.healthy ? 6 : 8, color: "#fff", weight: 1.5,
        fillColor: f.healthy ? "#3F8A5A" : "#C8553D", fillOpacity: 0.9, bubblingMouseEvents: false })
        .bindPopup(`<div class="popup"><b>${esc(f.cls)}</b> · ${(f.conf * 100).toFixed(0)}% · ${f.healthy ? "healthy" : "unhealthy"}<br>
          ${new Date(f.t * 1000).toLocaleTimeString()}${f.alt != null ? " · " + f.alt.toFixed(1) + " m" : ""}
          ${f.snapshot ? `<img src="${snapUrl(f.snapshot)}" alt="">` : ""}</div>`)
        .addTo(findingsLayer);
    });
    if (pts.length) map.fitBounds(L.latLngBounds(pts.map((f) => [f.lat, f.lon])).pad(0.3), { maxZoom: 19 });
    $("mapNote").textContent = `Scan #${id}: ${pts.length} of ${s.findings.length} pods have a GPS position; ${pts.filter((f) => !f.healthy).length} unhealthy.`;
  }

  // ----- plan -----
  function addWaypoint(lat, lon) {
    if (plan.waypoints.length >= 40) { setResult("At most 40 waypoints.", false); return; }
    plan.waypoints.push({ lat, lon, alt: +$("mAlt").value || 10, hold: +$("mHold").value || 0 });
    savePlan(); renderPlan();
  }
  $("wpClear").onclick = () => { if (!plan.waypoints.length || confirm("Remove all waypoints from the plan?")) { plan.waypoints = []; savePlan(); renderPlan(); } };

  function renderPlan() {
    const wps = plan.waypoints;
    if (planLayer) {
      planLayer.clearLayers();
      const line = [];
      const d = dronePos();
      if (d) line.push([d.lat, d.lon]);
      wps.forEach((w) => line.push([w.lat, w.lon]));
      if ($("mEnd").value === "RTL" && d && wps.length) line.push([d.lat, d.lon]);
      L.polyline(line, { color: "#3E7A5E", weight: 3, dashArray: d ? null : "4 6" }).addTo(planLayer);
      wps.forEach((w, i) => {
        const m = L.marker([w.lat, w.lon], { draggable: true, bubblingMouseEvents: false,
          icon: L.divIcon({ className: "", html: `<div class="wp-icon ${tooFar(w) ? "far" : ""}">${i + 1}</div>`, iconSize: [24, 24], iconAnchor: [12, 12] }) })
          .bindTooltip(`WP ${i + 1} · ${w.alt} m${w.hold ? " · hold " + w.hold + " s" : ""}`);
        m.on("dragend", () => { const p = m.getLatLng(); w.lat = p.lat; w.lon = p.lng; savePlan(); renderPlan(); });
        m.addTo(planLayer);
      });
    }
    const maxAlt = limits().max_alt;
    $("wpList").innerHTML = wps.length
      ? '<li class="head"><span>#</span><span>leg</span><span>alt m</span><span>hold s</span><span></span></li>' +
        wps.map((w, i) => {
          const prev = i ? wps[i - 1] : dronePos();
          return `<li class="${tooFar(w) ? "far" : ""}"><span class="num">${i + 1}</span>
            <span>${prev ? dist(prev, w).toFixed(0) + " m" : "–"}${tooFar(w) ? " · too far" : ""}</span>
            <input type="number" min="2" ${maxAlt ? `max="${maxAlt}"` : ""} step="1" value="${w.alt}" data-i="${i}" data-k="alt" aria-label="Waypoint ${i + 1} altitude">
            <input type="number" min="0" max="60" step="1" value="${w.hold}" data-i="${i}" data-k="hold" aria-label="Waypoint ${i + 1} hold">
            <button class="del" data-i="${i}" aria-label="Remove waypoint ${i + 1}">×</button></li>`;
        }).join("")
      : '<li class="muted">No waypoints yet.</li>';
    $("wpList").querySelectorAll("input").forEach((inp) => inp.onchange = () => {
      plan.waypoints[+inp.dataset.i][inp.dataset.k] = +inp.value; savePlan(); renderPlan();
    });
    $("wpList").querySelectorAll(".del").forEach((b) => b.onclick = () => { plan.waypoints.splice(+b.dataset.i, 1); savePlan(); renderPlan(); });

    let total = 0;
    const d = dronePos();
    const route = (d ? [d] : []).concat(wps, $("mEnd").value === "RTL" && d && wps.length ? [d] : []);
    for (let i = 1; i < route.length; i++) total += dist(route[i - 1], route[i]);
    const speed = +$("mSpeed").value || 1;
    const secs = total / speed + wps.reduce((a, w) => a + (+w.hold || 0), 0);
    $("wpSummary").textContent = wps.length
      ? `${plural(wps.length, "waypoint")} · ${total.toFixed(0)} m${d ? "" : " (without the leg from the drone)"} · about ${Math.ceil(secs / 60)} min` +
        (limits().max_dist ? ` · limit ${limits().max_dist} m from the drone, ${limits().max_alt} m high` : "")
      : "";
  }

  function setResult(text, ok) { const r = $("mResult"); r.textContent = text; r.className = "result-msg " + (ok ? "ok" : "err"); }

  $("mUpload").onclick = async () => {
    if (!plan.waypoints.length) { setResult("Add waypoints on the map first.", false); return; }
    savePlan();
    const body = { alt: plan.alt, speed: plan.speed, end: plan.end,
      waypoints: plan.waypoints.map((w) => ({ lat: w.lat, lon: w.lon, alt: +w.alt, hold: +w.hold || 0 })) };
    setResult(`Sending to ${droneName()}… (the Pi verifies it by reading it back)`, true);
    $("mUpload").disabled = true;
    try { onMission(await api("/mission" + dq(), { method: "POST", body: JSON.stringify(body) })); setResult(`Mission is on ${droneName()} and verified.`, true); }
    catch (e) { setResult("Not sent: " + e.message, false); }
    finally { $("mUpload").disabled = false; }
  };

  $("mRead").onclick = async () => {
    setResult("Reading the mission from the drone…", true);
    try {
      const m = await api("/mission/read" + dq(), { method: "POST" });
      onMission(m);
      const o = m.onboard;
      if (!o) { setResult("The drone has no mission from this app.", false); return; }
      if (plan.waypoints.length && !confirm("Replace your plan with the mission on the drone?")) { setResult("Kept your plan.", true); return; }
      plan.waypoints = o.waypoints.map((w) => ({ lat: w.lat, lon: w.lon, alt: Math.round(w.alt * 10) / 10, hold: w.hold }));
      $("mAlt").value = o.alt; $("mSpeed").value = o.speed; $("mEnd").value = o.end;
      savePlan(); renderPlan();
      setResult(`Loaded ${plural(plan.waypoints.length, "waypoint")} from the drone.`, true);
    } catch (e) { setResult("Could not read: " + e.message, false); }
  };

  // ----- flight commands -----
  const CONFIRM = { start: "Start the mission now? %s will take off and fly the waypoints.",
    rtl: "%s: return to the take-off point and land?", land: "%s: land right where it is now?" };
  async function command(action, btn) {
    if (CONFIRM[action] && !confirm(CONFIRM[action].replace("%s", droneName()))) return;
    btn.disabled = true;
    try { onMission(await api("/mission/command" + dq(), { method: "POST", body: JSON.stringify({ action }) })); setResult(`Command sent: ${action}.`, true); }
    catch (e) { setResult(`${action} refused: ${e.message}`, false); }
    finally { btn.disabled = false; renderChecks(); }
  }
  $("cStart").onclick = () => command("start", $("cStart"));
  document.querySelectorAll("[data-cmd]").forEach((b) => (b.onclick = () => command(b.dataset.cmd, b)));
  $("sideVideo").onclick = () => showTab("live");
  $("sideVideo").onkeydown = (e) => (e.key === "Enter" || e.key === " ") && showTab("live");
  $("saveArea").onclick = saveArea;
  $("centerDrone").onclick = () => { const d = dronePos(); if (map && d) map.setView([d.lat, d.lon], Math.max(map.getZoom(), 18)); else setResult("No drone position yet.", false); };

  function onTelemetry(t) {
    lastTelem = t || {};
    const d = dronePos();
    if (d && (!trailPts.length || dist(trailPts[trailPts.length - 1], d) > 0.5)) {
      trailPts.push(d); if (trailPts.length > 600) trailPts.shift();
    }
    updateDrone();
    renderOnboard();
    renderFlightState();
  }
  function updateDrone() {
    if (!map) return;
    const d = dronePos();
    if (!d) return;
    const icon = L.divIcon({ className: "", iconSize: [26, 26], iconAnchor: [13, 13],
      html: `<div class="drone-icon" style="transform:rotate(${lastTelem.heading || 0}deg)">▲</div>` });
    if (!droneMarker) droneMarker = L.marker([d.lat, d.lon], { icon, interactive: false, zIndexOffset: 1000 }).addTo(map);
    else { droneMarker.setLatLng([d.lat, d.lon]); droneMarker.setIcon(icon); }
    trail.setLatLngs(trailPts.map((p) => [p.lat, p.lon]));
    const m = limits().max_dist;
    if (m) {
      if (!rangeCircle) rangeCircle = L.circle([d.lat, d.lon], { radius: m, color: "#f2c48d", weight: 1, fill: false, dashArray: "6 6", interactive: false }).addTo(map);
      else rangeCircle.setLatLng([d.lat, d.lon]).setRadius(m);
    }
    if (!centeredOnce && !plan.waypoints.length) { centeredOnce = true; map.setView([d.lat, d.lon], 18); }
  }

  let onboardKey = "";
  function onMission(m) {
    const prevLimits = JSON.stringify(lastMission.limits);
    lastMission = m || {};
    renderOnboard();
    renderChecks();
    renderFlightState();
    if (JSON.stringify(lastMission.limits) !== prevLimits) renderPlan();
  }
  function renderOnboard() {
    if (!map) return;
    const o = lastMission.onboard;
    const key = JSON.stringify(o) + "|" + lastTelem.wp_current;
    if (key === onboardKey) return;
    onboardKey = key;
    onboardLayer.clearLayers();
    if (!o) return;
    // mission items on the drone: 0 home, 1 takeoff, 2 speed, 3.. waypoints
    const cur = lastTelem.wp_current != null ? lastTelem.wp_current - 2 : -1;
    L.polyline(o.waypoints.map((w) => [w.lat, w.lon]), { color: "#2a6fdb", weight: 2, dashArray: "6 5", interactive: false }).addTo(onboardLayer);
    o.waypoints.forEach((w, i) => L.marker([w.lat, w.lon], { interactive: false,
      icon: L.divIcon({ className: "", html: `<div class="wp-icon onboard ${i + 1 === cur ? "cur" : ""}">${i + 1}</div>`, iconSize: [18, 18], iconAnchor: [9, 9] }) }).addTo(onboardLayer));
  }
  function renderChecks() {
    const checks = lastMission.checks || [];
    $("checks").innerHTML = lastMission.pi_reachable === false
      ? `<li>Pi mission control not reachable${lastMission.error ? ": " + esc(lastMission.error) : ""}</li>`
      : checks.map((c) => `<li class="${c.ok ? "ok" : ""} ${c.level === "warn" ? "warnlvl" : ""}">${esc(c.text)}</li>`).join("");
    $("piMessages").innerHTML = (lastMission.messages || []).slice(-5).reverse().map((x) => `<li>${esc(typeof x === "string" ? x : x.text || JSON.stringify(x))}</li>`).join("");
    const blocked = checks.some((c) => c.level === "block" && !c.ok) || !lastMission.pi_reachable;
    $("cStart").disabled = blocked || !isOperator();
    $("cStart").title = blocked ? "Waiting for the checks below" : "";
  }
  function renderFlightState() {
    const t = lastTelem, o = lastMission.onboard;
    if (!t.pi_reachable) { $("flightState").textContent = "Pi not reachable"; return; }
    const n = o ? o.waypoints.length : 0;
    const cur = t.wp_current != null ? t.wp_current - 2 : null;
    const wp = t.mode === "AUTO" && o && cur >= 1 && cur <= n ? ` · waypoint ${cur} of ${n}` : "";
    $("flightState").textContent = `${t.mode || "?"}${t.armed ? " · armed" : " · disarmed"}${t.alt != null ? " · " + t.alt.toFixed(1) + " m" : ""}${wp}` +
      (o ? ` · ${n}-waypoint mission on board` : " · no mission on board");
  }

  function currentTab() {
    const t = location.hash.slice(1);
    return ["dash", "live", "scans", "map"].includes(t) ? t : "dash";
  }
  boot();
})();
