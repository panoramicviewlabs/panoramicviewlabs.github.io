import { parseJsonlStream } from "./panoramic-ui.js";

function esc(v) {
  return String(v ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function foldOracleRequests(events) {
  const reqMap = new Map();
  const gatesByPrefix = new Map();

  for (const ev of events) {
    const pairId = ev.boundary?.pair_id || ev.observation_id || "";
    const role = ev.boundary?.role || "";
    if (role === "gate" && pairId.includes("-feat-")) {
      const prefix = pairId.split("-feat-")[0];
      const list = gatesByPrefix.get(prefix) || [];
      list.push(ev);
      gatesByPrefix.set(prefix, list);
      continue;
    }
    if (!pairId) continue;
    const entry = reqMap.get(pairId) || {
      pairId,
      seq: ev.causal_seq ?? 0,
      observedAt: ev.observed_at,
      workflowId: ev.workflow_id,
      component: ev.component || "UnknownController",
      checkpointIn: ev.checkpoint_id,
      checkpointOut: "",
      uri: ev.boundary?.uri || "",
      outcome: ev.outcome,
      errorCode: ev.error_code || "",
      exceptionType: ev.exception?.type || "",
      codeLocation: null,
      durationMs: null,
      roleOut: "",
      featureChecks: [],
    };
    if (role === "ingress") {
      entry.seq = ev.causal_seq ?? entry.seq;
      entry.checkpointIn = ev.checkpoint_id;
      entry.uri = ev.boundary?.uri || entry.uri;
    } else {
      entry.checkpointOut = ev.checkpoint_id;
      entry.outcome = ev.outcome || entry.outcome;
      entry.errorCode = ev.error_code || entry.errorCode;
      entry.exceptionType = ev.exception?.type || entry.exceptionType;
      entry.roleOut = role;
      if (ev.code_location?.filepath) {
        entry.codeLocation = ev.code_location;
      }
      if (typeof ev.timing?.duration_ms === "number") {
        entry.durationMs = ev.timing.duration_ms;
      }
    }
    reqMap.set(pairId, entry);
  }

  const requests = [...reqMap.values()].sort((a, b) => a.seq - b.seq);
  for (const r of requests) {
    r.featureChecks = (gatesByPrefix.get(r.pairId) || []).map((g) => g.gate?.gate_id || g.checkpoint_id);
  }
  return requests;
}

function normalizeAssetKey(id) {
  return String(id || "").replace(/^(workflow|gate|system|narrative)\//, "");
}

function statusPillStyle(req) {
  if (req.outcome === "error") return "background:rgba(228,104,118,0.16); color:#e46876; border:1px solid rgba(228,104,118,0.45);";
  if (req.outcome === "rejected") return "background:rgba(241,122,54,0.16); color:#f17a36; border:1px solid rgba(241,122,54,0.45);";
  if (req.outcome === "redirected") return "background:rgba(230,195,132,0.16); color:#e6c384; border:1px solid rgba(230,195,132,0.45);";
  return "background:rgba(152,187,108,0.16); color:#98bb6c; border:1px solid rgba(152,187,108,0.45);";
}

function buildCueIndexes(requests) {
  const findIdx = (fn) => requests.findIndex(fn);
  return [
    { label: "500 #1: ?printable=true (nil.compact!)", idx: findIdx((r) => r.errorCode === "http_500" && r.workflowId === "schedule-publication"), tone: "err" },
    { label: "500 #2: GET /submissions (nil.id)", idx: findIdx((r) => r.errorCode === "http_500" && r.workflowId === "talk-submission-and-auto-speaker"), tone: "err" },
    { label: "Shadow: ActiveAdmin /admin", idx: findIdx((r) => r.workflowId === "admin-backoffice" && r.outcome === "ok"), tone: "warn" },
    { label: "Gate: Auth 401 (/admin vs Devise)", idx: findIdx((r) => r.outcome === "rejected"), tone: "warn" },
    { label: "Catchall: /:path 302 Loop", idx: findIdx((r) => r.workflowId === "cms-catchall-content"), tone: "warn" },
    { label: "Public Showcase + Feature.ok?", idx: findIdx((r) => r.workflowId === "speaker-rsvp-and-public-showcase" && r.featureChecks.length > 0), tone: "ok" },
  ].filter((c) => c.idx >= 0);
}

export async function mountCcsVisualizer(root, { bundleUrl, eventsUrl, viewerPresetUrl }) {
  if (!root) return;
  root.innerHTML = `<div class="card" style="color:var(--soft);">Loading Chicago Code Camp recovery artifacts...</div>`;

  try {
    const [bundleResp, eventsResp] = await Promise.all([fetch(bundleUrl), fetch(eventsUrl)]);
    if (!bundleResp.ok || !eventsResp.ok) {
      throw new Error(`HTTP error loading CCS bundle (${bundleResp.status}/${eventsResp.status})`);
    }
    const bundle = await bundleResp.json();
    const eventsText = await eventsResp.text();
    const parsed = parseJsonlStream(eventsText);
    const requests = foldOracleRequests(parsed.events);
    if (requests.length === 0) {
      throw new Error("No folded HTTP request pairs in ccs-oracle-2025-12.jsonl");
    }

    const assetByKey = new Map();
    for (const a of bundle.catalog?.assets || []) {
      assetByKey.set(normalizeAssetKey(a.id), a);
    }

    const cues = buildCueIndexes(requests);
    const state = {
      cursor: cues[0]?.idx ?? 0,
      playing: false,
      timer: null,
      activeTab: "diff",
      auditFilter: "all",
      selectedAssetKey: null,
    };

    root.innerHTML = `
      <section class="card" style="margin-bottom: 1.25rem;" aria-label="Chicago Code Camp Archaeological Telemetry Scrubber">
        <div style="display:flex; flex-wrap:wrap; gap:0.75rem; align-items:center; justify-content:space-between; margin-bottom:0.85rem;">
          <div>
            <p class="card-tag" style="margin-bottom:0.2rem;">Recording Deck · Real 2012 Oracle Log (${parsed.events.length} Events -> ${requests.length} Paired Requests)</p>
            <h2 style="margin:0;">Interactive 5-Layer POSIWID Debugger</h2>
          </div>
          <div style="display:flex; flex-wrap:wrap; gap:0.5rem; align-items:center;">
            <span id="pvlCcsCursorPill" class="pill" style="font-family:var(--mono);">Req 1 / ${requests.length}</span>
            <span id="pvlCcsStatusPill" class="pill" style="font-family:var(--mono);">HTTP 200</span>
          </div>
        </div>

        <div id="pvlCcsKpiStrip" style="display:grid; grid-template-columns:repeat(auto-fit, minmax(min(170px, 100%), 1fr)); gap:0.6rem; margin-bottom:0.9rem;"></div>

        <div style="margin-bottom:0.75rem;">
          <div style="font:700 0.72rem var(--mono); text-transform:uppercase; letter-spacing:0.06em; color:var(--brass); margin-bottom:0.4rem;">Jump to Recording Cue</div>
          <div id="pvlCcsCues" style="display:flex; flex-wrap:wrap; gap:0.45rem;"></div>
        </div>

        <div style="display:flex; flex-wrap:wrap; gap:0.5rem; align-items:center; margin-bottom:0.9rem;">
          <button id="pvlCcsPrevBtn" type="button" class="btn">Prev Req</button>
          <button id="pvlCcsPlayBtn" type="button" class="btn primary">Auto-Step</button>
          <button id="pvlCcsNextBtn" type="button" class="btn">Next Req</button>
          <input id="pvlCcsSlider" type="range" min="0" max="${requests.length - 1}" value="${state.cursor}" aria-label="Scrub oracle HTTP request timeline" style="flex:1 1 200px; accent-color:var(--gold); min-height:44px;" />
          <a class="btn" href="${esc(viewerPresetUrl)}">Inspect All ${parsed.events.length} Events in Viewer</a>
        </div>

        <div id="pvlCcsLayerGrid" style="display:grid; grid-template-columns:repeat(auto-fit, minmax(min(195px, 100%), 1fr)); gap:0.65rem; margin-bottom:0.95rem;"></div>

        <div id="pvlCcsSplitCompare" style="display:grid; grid-template-columns:repeat(auto-fit, minmax(min(300px, 100%), 1fr)); gap:0.75rem;"></div>
      </section>

      <section class="card" style="margin-bottom: 1.25rem;" aria-label="Before vs After Diff and Deterministic Audit">
        <div style="display:flex; flex-wrap:wrap; gap:0.65rem; align-items:center; justify-content:space-between; margin-bottom:0.85rem;">
          <div>
            <p class="card-tag" style="margin-bottom:0.2rem;">PVL Analysis Runners Output</p>
            <h2 style="margin:0;">Hypothesis Diff &amp; Deterministic Hazards Ledger</h2>
          </div>
          <div style="display:flex; flex-wrap:wrap; gap:0.45rem;" role="group" aria-label="Runner ledger tabs">
            <button type="button" class="btn ccs-tab-btn" data-tab="diff" aria-pressed="true">Before vs. After Diff</button>
            <button type="button" class="btn ccs-tab-btn" data-tab="audit" aria-pressed="false">panoramic audit (${bundle.audit.findings.length})</button>
            <button type="button" class="btn ccs-tab-btn" data-tab="workflows" aria-pressed="false">13 Catalog Workflows</button>
          </div>
        </div>
        <div id="pvlCcsTabBody"></div>
      </section>
    `;

    const kpiStrip = root.querySelector("#pvlCcsKpiStrip");
    const cuesBox = root.querySelector("#pvlCcsCues");
    const cursorPill = root.querySelector("#pvlCcsCursorPill");
    const statusPill = root.querySelector("#pvlCcsStatusPill");
    const slider = root.querySelector("#pvlCcsSlider");
    const playBtn = root.querySelector("#pvlCcsPlayBtn");
    const layerGrid = root.querySelector("#pvlCcsLayerGrid");
    const splitCompare = root.querySelector("#pvlCcsSplitCompare");
    const tabBody = root.querySelector("#pvlCcsTabBody");

    const beforeShadow = (bundle.diff_before?.shadow_paths || []).length;
    const afterMatched = (bundle.diff_after?.matched_nodes || []).length;
    const afterDead = (bundle.diff_after?.dead_branches || []).length;
    const afterHotspots = (bundle.diff_after?.fault_hotspots || []).length;
    const astSkipped = bundle.ast_stats?.skipped_files || 0;
    const astTotal = bundle.ast_stats?.total_files || 0;
    const th = bundle.audit?.test_health || {};

    kpiStrip.innerHTML = [
      { k: "Graphify AST Skip", v: `${astSkipped}/${astTotal} files`, sub: `Skipped .haml/.feature + ${bundle.ast_stats?.zero_symbol_code_files || 0} DSL .rb` },
      { k: "Before -> After Diff", v: `${beforeShadow} -> 0 shadow`, sub: `${afterMatched} matched · ${afterDead} dead/unexercised` },
      { k: "Oracle Faults Pinned", v: `${afterHotspots} HAML 500s`, sub: `printable.html.haml:1 & index.html.haml:5` },
      { k: "Test Illusion Check", v: `${th.active_cases || 0} act / ${th.commented_cases || 0} off`, sub: `4/4 Cucumber .feature files commented` },
    ].map((item) => `
      <div style="background:#12101a; border:1px solid var(--border); border-radius:8px; padding:0.65rem 0.75rem;">
        <div style="font:700 0.7rem var(--mono); text-transform:uppercase; color:var(--soft);">${esc(item.k)}</div>
        <div style="font:700 1.05rem var(--display); color:var(--gold); margin:0.15rem 0;">${esc(item.v)}</div>
        <div style="font-size:0.78rem; color:var(--muted);">${esc(item.sub)}</div>
      </div>`).join("");

    cuesBox.innerHTML = cues.map((c) => `
      <button type="button" class="btn ccs-cue-btn" data-idx="${c.idx}" style="font-size:0.82rem; border-color:${c.tone === "err" ? "rgba(228,104,118,0.5)" : c.tone === "warn" ? "rgba(230,195,132,0.45)" : "var(--border)"};">${esc(c.label)}</button>`).join("");

    function renderRequest(idx) {
      state.cursor = Math.max(0, Math.min(requests.length - 1, idx));
      slider.value = String(state.cursor);
      const req = requests[state.cursor];
      const activeKey = state.selectedAssetKey || normalizeAssetKey(req.workflowId);
      const asset = assetByKey.get(activeKey) || assetByKey.get(normalizeAssetKey(req.workflowId));

      cursorPill.textContent = `Req ${state.cursor + 1} / ${requests.length} · ${req.observedAt.slice(11, 19)}Z`;
      statusPill.setAttribute("style", `font-family:var(--mono); font-weight:700; ${statusPillStyle(req)}`);
      statusPill.textContent = req.errorCode ? req.errorCode.toUpperCase() : req.outcome.toUpperCase();

      const authActive = req.component.startsWith("Admin") || req.component.startsWith("ActiveAdmin") || req.component.startsWith("Devise") || req.outcome === "rejected";
      const featureText = req.featureChecks.length > 0 ? req.featureChecks.map((f) => f.replace("feature/", "")).join(", ") : "none on request";
      const viewDetail = req.codeLocation
        ? `${req.codeLocation.filepath}:${req.codeLocation.lineno}`
        : (req.errorCode ? req.errorCode : `${req.checkpointOut || req.outcome}${req.durationMs !== null ? ` (${req.durationMs}ms)` : ""}`);

      const layers = [
        {
          n: "1. HTTP Route Ingress",
          active: true,
          tone: "var(--cyan)",
          main: req.uri || req.checkpointIn,
          sub: "config/routes.rb (0 AST symbols)",
        },
        {
          n: "2. Auth & Admin Scope",
          active: authActive,
          tone: req.outcome === "rejected" ? "var(--ember)" : "var(--brass)",
          main: req.component.startsWith("ActiveAdmin") || req.component.startsWith("Admin::")
            ? "ActiveAdmin / AdminUser"
            : req.component.startsWith("Devise::")
              ? "Devise /d/users"
              : (req.outcome === "rejected" ? "401 Rejected Gate" : "CanCan / Guest"),
          sub: authActive ? "Isolated auth boundary hit" : "Public / CanCan pass-through",
        },
        {
          n: "3. Controller / DSL Seam",
          active: true,
          tone: "var(--gold)",
          main: req.component,
          sub: `workflow=${req.workflowId}`,
        },
        {
          n: "4. Feature.ok? DB Gate",
          active: req.featureChecks.length > 0,
          tone: "var(--ok)",
          main: req.featureChecks.length > 0 ? `${req.featureChecks.length} SQL lookups` : "No layout query",
          sub: featureText,
        },
        {
          n: "5. HAML View & Egress",
          active: true,
          tone: req.outcome === "error" ? "var(--err)" : req.outcome === "redirected" ? "var(--warn)" : "var(--ok)",
          main: viewDetail,
          sub: req.exceptionType ? req.exceptionType : `role=${req.roleOut || "egress"}`,
        },
      ];

      layerGrid.innerHTML = layers.map((l) => `
        <div style="background:${l.active ? "#191525" : "#110f18"}; border:1px solid ${l.active ? l.tone : "rgba(223,193,120,0.14)"}; border-radius:10px; padding:0.7rem 0.75rem; opacity:${l.active ? "1" : "0.72"}; min-inline-size:0;">
          <div style="font:700 0.7rem var(--mono); text-transform:uppercase; letter-spacing:0.04em; color:${l.tone}; margin-bottom:0.25rem;">${esc(l.n)}</div>
          <div style="font:600 0.88rem var(--mono); color:var(--text); overflow-wrap:anywhere;">${esc(l.main)}</div>
          <div style="font-size:0.78rem; color:var(--soft); margin-top:0.25rem; overflow-wrap:anywhere;">${esc(l.sub)}</div>
        </div>`).join("");

      const matchingAudit = (bundle.audit?.findings || []).filter((f) => {
        if (!asset?.sources) return false;
        return asset.sources.some((s) => f.path === s.path);
      });

      const anchorsHtml = (asset?.sources || []).map((s) => `<code>${esc(s.path)}:${s.start_line}-${s.end_line}</code>`).join(" · ");
      const auditHtml = matchingAudit.length > 0
        ? matchingAudit.map((f) => `<li><strong style="color:${f.severity === "high" ? "var(--err)" : "var(--warn)"};">${esc(f.rule)}</strong> (${esc(f.path)}:${f.line}): ${esc(f.summary)}</li>`).join("")
        : `<li>No static idiom finding directly attached to this asset's paths; see full Audit tab for codebase-wide checks.</li>`;

      splitCompare.innerHTML = `
        <div style="background:var(--daylight-panel); border:1px solid var(--border); border-radius:10px; padding:0.85rem;">
          <div style="font:700 0.72rem var(--mono); text-transform:uppercase; letter-spacing:0.05em; color:var(--brass); margin-bottom:0.35rem;">Left Lens · Static Hypothesis (${esc(asset?.id || req.workflowId)})</div>
          <p style="margin:0 0 0.45rem; font-size:0.9rem;"><strong>Purpose:</strong> ${esc(asset?.narrative?.stated_purpose || "Unmapped workflow")}</p>
          <p style="margin:0 0 0.45rem; font-size:0.86rem; color:var(--muted);"><strong>Promise:</strong> ${esc(asset?.narrative?.promise || "-")}</p>
          <div style="font-size:0.8rem; color:var(--soft); overflow-wrap:anywhere;"><strong>Source anchors:</strong> ${anchorsHtml || "none"}</div>
        </div>
        <div style="background:var(--spectral-panel); border:1px solid ${req.outcome === "error" ? "var(--err)" : "var(--border)"}; border-radius:10px; padding:0.85rem;">
          <div style="font:700 0.72rem var(--mono); text-transform:uppercase; letter-spacing:0.05em; color:${req.outcome === "error" ? "var(--err)" : "var(--gold)"}; margin-bottom:0.35rem;">Right Lens · POSIWID Observed + Audit Pressure</div>
          <p style="margin:0 0 0.45rem; font-size:0.88rem; color:var(--text);">${esc(asset?.narrative?.consequence_if_broken || "Observed directly in oracle trace.")}</p>
          <ul style="margin:0.35rem 0 0; padding-left:1.1rem; font-size:0.82rem; color:var(--muted);">${auditHtml}</ul>
        </div>`;

      for (const b of cuesBox.querySelectorAll(".ccs-cue-btn")) {
        b.classList.toggle("primary", Number(b.dataset.idx) === state.cursor);
      }
    }

    function renderTab() {
      for (const b of root.querySelectorAll(".ccs-tab-btn")) {
        const active = b.dataset.tab === state.activeTab;
        b.setAttribute("aria-pressed", active ? "true" : "false");
        b.classList.toggle("primary", active);
      }

      if (state.activeTab === "diff") {
        const b = bundle.diff_before || {};
        const a = bundle.diff_after || {};
        tabBody.innerHTML = `
          <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(min(280px, 100%), 1fr)); gap:0.8rem;">
            <div style="background:#1a131c; border:1px solid rgba(228,104,118,0.35); border-radius:10px; padding:0.85rem;">
              <h3 style="margin:0 0 0.35rem; font-size:1rem; color:var(--err);">Pass 1: Static Hypothesis Diff</h3>
              <p style="margin:0 0 0.45rem; font-size:0.86rem; color:var(--muted);">Before running oracle logs, static AST + route guesses matched only <strong>${(b.matched_nodes || []).length}</strong> workflows and missed <strong>${(b.shadow_paths || []).length} live shadow systems</strong>:</p>
              <ul style="margin:0; padding-left:1.1rem; font-size:0.84rem;">
                ${(b.shadow_paths || []).map((s) => `<li><code>${esc(s)}</code> <span style="color:var(--soft);">(running live, invisible in static catalog)</span></li>`).join("")}
              </ul>
            </div>
            <div style="background:#121b18; border:1px solid rgba(152,187,108,0.35); border-radius:10px; padding:0.85rem;">
              <h3 style="margin:0 0 0.35rem; font-size:1rem; color:var(--ok);">Pass 2: Reconciled Diff (-compare control:operational)</h3>
              <p style="margin:0 0 0.45rem; font-size:0.86rem; color:var(--muted);">Shadow paths collapsed <strong>4 -> 0</strong>. Remaining <strong>${(a.dead_branches || []).length} unexercised/dead branches</strong> queued once Colima runs specs:</p>
              <ul style="margin:0 0 0.5rem; padding-left:1.1rem; font-size:0.84rem;">
                ${(a.dead_branches || []).map((d) => `<li><code>${esc(d)}</code></li>`).join("")}
              </ul>
              <div style="font-size:0.82rem; color:var(--warn);"><strong>Pinned Fault Hotspots:</strong> ${(a.fault_hotspots || []).map((h) => `<code>${esc(h.filepath)}:${h.lineno}</code> (${esc(h.exception_type)})`).join(" · ")}</div>
            </div>
          </div>`;
      } else if (state.activeTab === "audit") {
        const list = (bundle.audit?.findings || []).filter((f) => state.auditFilter === "all" || f.severity === state.auditFilter);
        tabBody.innerHTML = `
          <div style="display:flex; flex-wrap:wrap; gap:0.45rem; margin-bottom:0.7rem;">
            ${["all", "high", "medium"].map((sev) => `<button type="button" class="btn ccs-sev-btn ${state.auditFilter === sev ? "primary" : ""}" data-sev="${sev}">${sev.toUpperCase()}</button>`).join("")}
            <span style="margin-left:auto; font:0.82rem var(--mono); color:var(--soft);">oracle preflight: ${esc(bundle.oracle_port_collision?.summary)}</span>
          </div>
          <div class="table-wrap" style="margin-block:0;">
            <table>
              <thead><tr><th>Severity</th><th>Rule</th><th>File:Line</th><th>Finding</th></tr></thead>
              <tbody>
                ${list.map((f) => `
                  <tr>
                    <td style="color:${f.severity === "high" ? "var(--err)" : "var(--warn)"}; font-weight:700;">${esc(f.severity.toUpperCase())}</td>
                    <td><code>${esc(f.rule)}</code></td>
                    <td><code>${esc(f.path)}${f.line ? `:${f.line}` : ""}</code></td>
                    <td>${esc(f.summary)}</td>
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>`;
        for (const sb of tabBody.querySelectorAll(".ccs-sev-btn")) {
          sb.addEventListener("click", () => {
            state.auditFilter = sb.dataset.sev;
            renderTab();
          });
        }
      } else {
        const assets = bundle.catalog?.assets || [];
        tabBody.innerHTML = `
          <div class="table-wrap" style="margin-block:0;">
            <table>
              <thead><tr><th>Workflow / Gate</th><th>Lifecycle</th><th>Sources</th><th>POSIWID Tension</th></tr></thead>
              <tbody>
                ${assets.map((a) => `
                  <tr>
                    <td><button type="button" class="btn ccs-asset-pick" data-key="${esc(normalizeAssetKey(a.id))}" style="font-size:0.78rem; padding:0.25rem 0.55rem; min-height:36px;">${esc(a.id)}</button></td>
                    <td><code>${esc(a.lifecycle)}</code></td>
                    <td>${(a.sources || []).map((s) => `<code>${esc(s.path)}:${s.start_line}-${s.end_line}</code>`).join("<br>")}</td>
                    <td style="font-size:0.83rem; color:var(--muted);">${esc(a.narrative?.consequence_if_broken || a.narrative?.promise)}</td>
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>`;
        for (const ab of tabBody.querySelectorAll(".ccs-asset-pick")) {
          ab.addEventListener("click", () => {
            state.selectedAssetKey = ab.dataset.key;
            const matchIdx = requests.findIndex((r) => normalizeAssetKey(r.workflowId) === state.selectedAssetKey);
            renderRequest(matchIdx >= 0 ? matchIdx : state.cursor);
            root.scrollIntoView({ behavior: "smooth", block: "start" });
          });
        }
      }
    }

    root.querySelector("#pvlCcsPrevBtn").addEventListener("click", () => { state.selectedAssetKey = null; renderRequest(state.cursor - 1); });
    root.querySelector("#pvlCcsNextBtn").addEventListener("click", () => { state.selectedAssetKey = null; renderRequest(state.cursor + 1); });
    slider.addEventListener("input", () => { state.selectedAssetKey = null; renderRequest(Number(slider.value)); });
    cuesBox.addEventListener("click", (ev) => {
      const btn = ev.target.closest(".ccs-cue-btn");
      if (!btn) return;
      state.selectedAssetKey = null;
      renderRequest(Number(btn.dataset.idx));
    });
    playBtn.addEventListener("click", () => {
      state.playing = !state.playing;
      playBtn.textContent = state.playing ? "Pause" : "Auto-Step";
      if (state.playing) {
        state.timer = setInterval(() => {
          state.selectedAssetKey = null;
          renderRequest((state.cursor + 1) % requests.length);
        }, 1200);
      } else if (state.timer) {
        clearInterval(state.timer);
        state.timer = null;
      }
    });
    for (const tb of root.querySelectorAll(".ccs-tab-btn")) {
      tb.addEventListener("click", () => {
        state.activeTab = tb.dataset.tab;
        renderTab();
      });
    }

    renderRequest(state.cursor);
    renderTab();
  } catch (err) {
    root.innerHTML = `<div class="card" style="color:var(--err);">Failed to initialize CCS explorer: ${esc(err?.message || String(err))}</div>`;
  }
}
