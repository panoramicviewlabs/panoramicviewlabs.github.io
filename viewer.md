---
layout: default
title: Live Portable Evidence Viewer
description: Inspect JSONL telemetry runs, isolate synthetic control cohorts, and explore 1:1 boundary pairs and Gates & Waits waterfalls in your browser.
---

{% include view_nav.html %}

<section class="hero">
  <p class="eyebrow">Powered by <code>@panoramicviewlabs/core/ui</code> (Zero Build, Static Browser ESM)</p>
  <h1>Live Portable Evidence Viewer</h1>
  <p class="lede">
    Paste or upload any <code>panoramic.event.v1</code> or <code>panoramic.gate.v1</code> JSONL stream, switch cohorts to isolate synthetic control runs from operational baselines, and inspect boundary pair closure plus Gates &amp; Waits waterfalls directly in your browser.
  </p>
  <div class="cta-row">
    <button id="loadSplitLensBtn" class="btn preset-btn" data-preset="split-lens" type="button">Split-Lens Inspector (4% Drop)</button>
    <button id="loadShowcaseBtn" class="btn preset-btn" data-preset="showcase" type="button">Bare-Metal Polyglot + OTLP Showcase</button>
    <button id="loadComparisonBtn" class="btn preset-btn" data-preset="comparison" type="button">With vs. Without (Cohort Compare)</button>
    <button id="loadProofLabBtn" class="btn preset-btn" data-preset="proof-lab" type="button">4-Stage Proof &amp; Teaching Lab</button>
    <button id="loadMixedBtn" class="btn preset-btn" data-preset="mixed" type="button">Load Mixed Multi-Terrain Demo</button>
    <button id="loadMediaBtn" class="btn preset-btn" data-preset="media" type="button">Media Pipeline + ztranscribe Run</button>
    <button id="loadPhalanxBtn" class="btn preset-btn" data-preset="phalanx" type="button">Phalanx Duel (Control Cohort)</button>
    <button id="loadCcsBtn" class="btn preset-btn" data-preset="ccs" type="button">Chicago Code Camp (2012 Oracle)</button>
  </div>
</section>

<section id="splitLensPanel" class="split-lens-stage" style="margin-bottom: 1.25rem;" aria-label="Split-Lens Diagnostic Comparison">
  <div class="split-lens-emblem-row" style="margin-bottom:0.85rem;">
    <div>
      <strong style="font-size:1rem;">Split-Lens Live Inspector</strong>
      <div id="splitLensSubtitle" style="color:var(--muted); font-size:0.86rem;">Comparing gateway illusion against 1:1 causal pair closure for active cohort</div>
    </div>
    <div class="pill-row" role="group" aria-label="Filter runs by boundary pair state">
      <button type="button" class="btn pair-filter-btn" data-filter="all" aria-pressed="true">All Pairs</button>
      <button type="button" class="btn pair-filter-btn" data-filter="open" aria-pressed="false">Open / Silent Drops</button>
      <button type="button" class="btn pair-filter-btn" data-filter="closed" aria-pressed="false">Closed</button>
      <button type="button" class="btn pair-filter-btn" data-filter="error" aria-pressed="false">Interrupts / Errors</button>
    </div>
  </div>
  <div class="split-panes">
    <div class="lens-pane lens-daylight">
      <div class="lens-label">Daylight Dashboard (HTTP Status Only)</div>
      <div id="daylightMetric" class="lens-metric">Scanning...</div>
      <p id="daylightDetail" class="lens-detail">Waiting for telemetry stream...</p>
    </div>
    <div class="lens-pane lens-spectral">
      <div class="lens-label">Spectral Proof (1:1 Boundary Pairs)</div>
      <div id="spectralMetric" class="lens-metric">Scanning...</div>
      <p id="spectralDetail" class="lens-detail">Waiting for telemetry stream...</p>
    </div>
  </div>
</section>

<section id="narrativeTensionPanel" class="card" style="margin-bottom: 1.25rem;" aria-label="Stated Narrative vs. Observed POSIWID Tension">
  <div style="display:flex; flex-wrap:wrap; gap:0.65rem; align-items:center; justify-content:space-between; margin-bottom:0.75rem;">
    <div>
      <h2 style="margin:0;">Stated Narrative vs. Observed Reality (Agent Dialogue)</h2>
      <p style="margin:0.2rem 0 0; color:var(--soft); font-size:0.86rem;">Compare why the process claims to exist against what runtime signals prove it actually does.</p>
    </div>
    <span id="narrativeTensionBadge" class="pill status-warn" style="font-weight:700;">Evaluating tension...</span>
  </div>
  <div class="cards cols-2" style="margin-bottom:0.85rem;">
    <div style="background:#12101a; border:1px solid var(--border); border-radius:10px; padding:0.85rem;">
      <p class="card-tag" style="margin-bottom:0.35rem;">Stated Narrative Contract</p>
      <label class="pvl-field" style="margin-bottom:0.55rem;">
        Stated Purpose (Why this process exists)
        <input id="narrativePurposeInput" type="text" value="" style="background:#0b0911; color:var(--text); border:1px solid var(--border); border-radius:6px; min-block-size:44px; padding:0.45rem 0.6rem; font-size:0.86rem; width:100%;" />
      </label>
      <label class="pvl-field" style="margin-bottom:0.55rem;">
        Verifiable Promise (What egress guarantees)
        <input id="narrativePromiseInput" type="text" value="" style="background:#0b0911; color:var(--text); border:1px solid var(--border); border-radius:6px; min-block-size:44px; padding:0.45rem 0.6rem; font-size:0.86rem; width:100%;" />
      </label>
      <p id="narrativeConsequenceText" style="margin:0; font-size:0.83rem; color:var(--soft);"></p>
      <p id="narrativeAssumptionsText" style="margin:0.4rem 0 0; font-size:0.82rem; color:var(--muted);"></p>
      <p id="narrativeNonGoalsText" style="margin:0.25rem 0 0; font-size:0.8rem; color:var(--soft);"></p>
    </div>
    <div style="background:#12101a; border:1px solid var(--border); border-radius:10px; padding:0.85rem; display:flex; flex-direction:column; justify-content:space-between; gap:0.65rem;">
      <div>
        <p class="card-tag" style="margin-bottom:0.35rem;">Signal Tension &amp; Pavel Agent Question</p>
        <div id="narrativeHeadline" style="font-weight:700; color:var(--gold); font-size:0.98rem; margin-bottom:0.35rem;">Waiting for signal...</div>
        <p id="narrativeObservedSummary" style="margin:0 0 0.6rem; font-size:0.86rem; color:var(--muted);"></p>
        <div style="background:#0b0911; border-left:3px solid var(--ember); padding:0.55rem 0.75rem; border-radius:0 6px 6px 0;">
          <div style="font:700 0.74rem var(--mono); text-transform:uppercase; letter-spacing:0.06em; color:var(--brass); margin-bottom:0.2rem;">Dialogue Prompt (Agent &lt;-&gt; Human)</div>
          <p id="narrativeDialoguePrompt" style="margin:0; font-size:0.86rem; color:var(--text);"></p>
        </div>
      </div>
      <div style="display:flex; flex-wrap:wrap; gap:0.5rem; align-items:center; justify-content:space-between;">
        <span id="narrativeRefMeta" style="font:0.78rem var(--mono); color:var(--soft);"></span>
        <button id="copyNarrativeBriefBtn" type="button" class="btn">Copy Agent Tension Brief (JSON)</button>
      </div>
    </div>
  </div>
</section>

<section class="card" style="margin-bottom: 1.25rem;">
  <div style="display:flex; flex-wrap:wrap; gap:0.85rem; align-items:center; justify-content:space-between; margin-bottom:0.75rem;">
    <strong>JSONL Evidence Stream</strong>
    <div style="display:flex; flex-wrap:wrap; gap:0.6rem; align-items:center;">
      <label style="font-size:0.9rem;">
        Cohort:
        <select id="cohortSelect" style="min-height:44px; background:#16161d; color:#dcd7ba; border:1px solid #363646; border-radius:4px; padding:0.28rem 0.5rem;">
          <option value="operational">operational</option>
          <option value="control">control</option>
        </select>
      </label>
      <input id="jsonlFile" type="file" accept=".jsonl,.json,.txt" aria-label="Upload JSONL telemetry file" style="min-height:44px; padding-block:0.45rem; font-size:0.85rem;" />
      <button id="renderBtn" class="btn primary" type="button">Render Stream</button>
    </div>
  </div>
  <textarea id="jsonlInput" rows="8" aria-label="JSONL Evidence Stream input" style="width:100%; background:#121218; color:#dcd7ba; border:1px solid #363646; border-radius:6px; padding:0.65rem; font-family:ui-monospace,monospace; font-size:0.82rem;"></textarea>
  <div style="display:flex; flex-wrap:wrap; gap:0.5rem 1rem; align-items:center; justify-content:space-between; margin-top:0.55rem;">
    <p id="summaryLine" style="margin:0; color:var(--soft); font-size:0.88rem;"></p>
    <p id="renderFeedback" aria-live="polite" style="margin:0; color:var(--ok); font-size:0.85rem; font-family:var(--mono);"></p>
  </div>
</section>

<div id="viewerResults" class="cards" style="grid-template-columns: repeat(auto-fit, minmax(min(360px, 100%), 1fr));">
  <section class="card">
    <h2>Runs &amp; Paired Boundary Seams</h2>
    <div id="runsRoot" style="color:var(--soft);">Loading sample stream...</div>
  </section>
  <section class="card">
    <h2>Gates &amp; Waits Waterfall</h2>
    <div id="gatesRoot" style="color:var(--soft);">Loading sample stamps...</div>
  </section>
</div>

<script type="module">
  import { evaluateNarrativeTension, parseJsonlStream, projectJourneys, projectGatesAndWaits } from "{{ '/assets/js/panoramic-ui.js' | relative_url }}";

  const PRESET_NARRATIVES = {
    "comparison": {
      narrative_id: "narrative/checkout-application-durability",
      stated_purpose: "Carry an applicant safely through wizard step 4 so submitted signatures persist cleanly instead of failing silently on client cookies.",
      promise: "Every step-4 submission closes its 1:1 boundary pair into DynamoDB/PostgreSQL storage before gateway HTTP 200 reports success.",
      consequence_if_broken: "Applicants with >4 KB headers see green pages while losing signed checkout applications.",
      assumptions: ["Client session payload stays under 4 KB Rack/cookie limit or spills cleanly to DynamoDB/PostgreSQL."],
      non_goals: ["Gateway HTTP 200 alone does not prove downstream step persistence."],
      acceptable_interrupts: ["human_cancel"],
      dialogue_prompt: "Run-case-silent-drop returned HTTP 200 yet left pair-case-drop open. Is the Rack 4 KB cookie guard still dropping sessions without a fail-closed error, or did step 4 move async?"
    },
    "split-lens": {
      narrative_id: "narrative/checkout-application-durability",
      stated_purpose: "Guarantee 1:1 closure from gateway ingress through session storage and signature commit before returning HTTP 200.",
      promise: "Zero unclosed boundary pairs remain open behind gateway 200 responses.",
      consequence_if_broken: "Daylight metrics show 100% green while 4% of live applicants stall with unclosed pairs.",
      acceptable_interrupts: ["human_cancel"],
      dialogue_prompt: "Split-Lens highlights open=1 on pair-case-drop while gateway sees 0 errors. Ask whether the fix lies in session offloading (DynamoDB rescue) or stricter API egress rejection."
    },
    "showcase": {
      narrative_id: "narrative/polyglot-cross-runtime-parity",
      stated_purpose: "Prove Go, Ruby, Python, TypeScript, and OTLP collectors share identical journey and pair conservation semantics.",
      promise: "Every started boundary pair resolves 1:1 across heterogeneous services without losing correlation identity.",
      consequence_if_broken: "Cross-language async hops drop context between services, breaking root-cause reconstruction.",
      acceptable_interrupts: ["gate_hold", "timeout"],
      dialogue_prompt: "Inspect any open pair or high wait across runtimes to see which handoff boundary failed to propagate traceparent/correlation_id."
    },
    "proof-lab": {
      narrative_id: "narrative/proof-lab-calibration-baseline",
      stated_purpose: "Establish trustworthy cohort-isolated telemetry before promoting alerting thresholds or Z3 safety gates.",
      promise: "Operational runs close cleanly while control drills remain strictly quarantined from production baselines.",
      consequence_if_broken: "Mixed synthetic probes corrupt real latency percentiles and mask genuine operational drops.",
      acceptable_interrupts: ["human_cancel", "gate_hold"],
      dialogue_prompt: "Compare operational vs. control cohorts to verify that intentional fault drills stay inside control."
    },
    "media": {
      narrative_id: "narrative/media-pipeline-ingest-to-publish",
      stated_purpose: "Turn recorded media assets into verified transcripts, lessons, and published clips without silent queue loss.",
      promise: "Each accepted intake asset closes pair-ingest-660 at publication or emits an explicit error/quarantine.",
      consequence_if_broken: "Recordings appear accepted in DB while transcription or publishing stalls invisibly.",
      acceptable_interrupts: ["gate_hold", "human_cancel"],
      dialogue_prompt: "Check whisper_gpu handoff latency and pair closure when asset turnaround slows down."
    },
    "phalanx": {
      narrative_id: "narrative/phalanx-deterministic-combat-turn",
      stated_purpose: "Verify combat turn resolution deterministically under synthetic reference control probes.",
      promise: "Every turn.action WebSocket ingress pairs 1:1 with deterministic PostgreSQL match action egress in <10 ms.",
      consequence_if_broken: "Desynchronized turn state between WebSocket transport and persistent combat ledger.",
      assumptions: ["Engine math runs deterministically from declared seed without hidden RNG.", "MatchActor preserves payload & narrative_ref across events."],
      non_goals: ["Telemetry streams never leak hidden opponent deck order."],
      acceptable_interrupts: ["human_cancel"],
      dialogue_prompt: "Keep Phalanx reference tracer in cohort=control; check turn latency regressions between commits."
    },
    "ccs": {
      narrative_id: "narrative/ccs-platform",
      stated_purpose: "Operate the annual free Chicago Code Camp lifecycle from CFP intake and committee curation to confirmed showcase and printable day-of-camp schedule.",
      promise: "Every public lookup, submission, schedule matrix request, and admin operation closes cleanly without crashing.",
      consequence_if_broken: "Unparsed HAML templates crash HTTP 500 (/schedules?printable=true nil.compact!, anonymous /submissions nil.id), while live organizers operate through ActiveAdmin and Feature.ok? gates missed by AST scans.",
      assumptions: ["Oracle capture from ccs-2025-12 reflects real Rails 3 / Ruby 1.9.3 request routing.", "All four historical Cucumber feature specs remain commented out until container specs run."],
      non_goals: ["Does not establish live traffic coverage for unexercised /submissions/accept, /reject, or /imports seams."],
      acceptable_interrupts: ["http_401 auth gate rejection"],
      dialogue_prompt: "Inspect the two http_500 view crashes alongside the 86 Feature.ok? layout checks and ActiveAdmin paths: test what the app ACTUALLY does before modernizing Rails."
    },
    "mixed": {
      narrative_id: "narrative/multi-terrain-isolation",
      stated_purpose: "Observe heterogeneous production and synthetic control workflows together while evaluating SLO health strictly per cohort.",
      promise: "Each workflow fulfills its own domain promise without leaking control probe failures into operational health.",
      consequence_if_broken: "Healthy pipelines falsely alert on control drills, or silent operational drops hide behind synthetic passes.",
      acceptable_interrupts: ["gate_hold", "human_cancel"],
      dialogue_prompt: "Toggle between operational and control cohorts to inspect how each system balances its promise."
    }
  };

  const MEDIA_LINES = [
    JSON.stringify({
      schema_version: "panoramic.event.v1",
      observation_id: "0194f1c0-0001-7000-8000-000000000001",
      observed_at: "2026-12-22T17:00:00.000Z",
      journey_id: "asset-660",
      run_id: "mp-run-660-a",
      workflow_id: "media-publication",
      flow_id: "media-publication.v3",
      cohort: "operational",
      checkpoint_id: "intake.asset_registered",
      stage: "intake",
      outcome: "ok",
      boundary: { pair_id: "pair-ingest-660", role: "ingress", uri: "pg://media_assets/660" },
      timing: { duration_ms: 42.1, queue_wait_ms: 8.0 },
      service: { name: "media-pipeline", namespace: "just3ws" }
    }),
    JSON.stringify({
      schema_version: "panoramic.event.v1",
      observation_id: "0194f1c0-0001-7000-8000-000000000002",
      observed_at: "2026-12-22T17:00:02.150Z",
      journey_id: "asset-660",
      run_id: "mp-run-660-a",
      workflow_id: "media-publication",
      flow_id: "media-publication.v3",
      cohort: "operational",
      checkpoint_id: "ztranscribe.whisper_gpu",
      stage: "transcription",
      outcome: "ok",
      boundary: { pair_id: "pair-zt-660", role: "checkpoint", uri: "subprocess://ztranscribe" },
      gate: { gate_id: "transcript_confidence", disposition: "continued", reason_code: "threshold_met", owner: "pipeline" },
      timing: { duration_ms: 1420.5, queue_wait_ms: 12.0, handoff_latency_ms: 34.2 },
      service: { name: "ztranscribe", namespace: "just3ws" }
    }),
    JSON.stringify({
      schema_version: "panoramic.event.v1",
      observation_id: "0194f1c0-0001-7000-8000-000000000003",
      observed_at: "2026-12-22T17:00:04.300Z",
      journey_id: "asset-660",
      run_id: "mp-run-660-a",
      workflow_id: "media-publication",
      flow_id: "media-publication.v3",
      cohort: "operational",
      checkpoint_id: "publish.youtube_clip",
      stage: "publish",
      outcome: "ok",
      boundary: { pair_id: "pair-ingest-660", role: "egress", uri: "https://youtube.com/watch?v=demo" },
      timing: { duration_ms: 615.0 },
      service: { name: "media-pipeline", namespace: "just3ws" }
    })
  ];

  const PHALANX_LINES = [
    JSON.stringify({
      schema_version: "panoramic.event.v1",
      observation_id: "0194f1c0-0002-7000-8000-000000000001",
      observed_at: "2026-12-22T17:01:00.000Z",
      journey_id: "match-0194f1c0-9999",
      run_id: "turn-0012",
      correlation_id: "ws-session-abc",
      workflow_id: "turn.action",
      flow_id: "phalanx-combat.v1",
      cohort: "control",
      fixture_key: "combat-reference-proof",
      checkpoint_id: "combat.ingress",
      stage: "attack",
      outcome: "ok",
      boundary: { pair_id: "pair-ws-12", role: "ingress", uri: "ws://match/match-0194f1c0-9999" },
      timing: { duration_ms: 0.9 },
      service: { name: "phx-server", namespace: "phalanxduel" }
    }),
    JSON.stringify({
      schema_version: "panoramic.event.v1",
      observation_id: "0194f1c0-0002-7000-8000-000000000002",
      observed_at: "2026-12-22T17:01:00.003Z",
      journey_id: "match-0194f1c0-9999",
      run_id: "turn-0012",
      correlation_id: "ws-session-abc",
      workflow_id: "turn.action",
      flow_id: "phalanx-combat.v1",
      cohort: "control",
      fixture_key: "combat-reference-proof",
      checkpoint_id: "combat.resolution",
      stage: "combat",
      outcome: "ok",
      boundary: { pair_id: "pair-ws-12", role: "egress", uri: "pg://match_actions/12" },
      timing: { duration_ms: 2.4 },
      service: { name: "duel-cli", namespace: "phalanxduel" }
    })
  ];

  const GATE_LINES = [
    JSON.stringify({
      schema_version: "panoramic.gate.v1",
      work_item_id: "PVL-013",
      gate_id: "contract_validation",
      owner_role: "spec",
      span_kind: "gate_work",
      stamped_at: "2026-12-22T18:10:00Z",
      duration_ms: 4200,
      wait_ms: 0,
      source_kind: "ci",
      source_ref: "339c0f0"
    }),
    JSON.stringify({
      schema_version: "panoramic.gate.v1",
      work_item_id: "PVL-013",
      gate_id: "human_touchid_sign",
      owner_role: "operator",
      span_kind: "human_wait",
      stamped_at: "2026-12-22T18:10:45Z",
      duration_ms: 1200,
      wait_ms: 43800,
      source_kind: "git",
      source_ref: "c5b293f4"
    }),
    JSON.stringify({
      schema_version: "panoramic.gate.v1",
      work_item_id: "PVL-013",
      gate_id: "portal_build_verify",
      owner_role: "agent",
      span_kind: "gate_work",
      stamped_at: "2026-12-22T18:12:00Z",
      duration_ms: 6800,
      wait_ms: 8200,
      source_kind: "ci",
      source_ref: "jekyll-build"
    })
  ];

  const jsonlInput = document.getElementById("jsonlInput");
  const cohortSelect = document.getElementById("cohortSelect");
  const jsonlFile = document.getElementById("jsonlFile");
  const summaryLine = document.getElementById("summaryLine");
  const renderFeedback = document.getElementById("renderFeedback");
  const runsRoot = document.getElementById("runsRoot");
  const gatesRoot = document.getElementById("gatesRoot");
  const viewerResults = document.getElementById("viewerResults");
  const daylightMetric = document.getElementById("daylightMetric");
  const daylightDetail = document.getElementById("daylightDetail");
  const spectralMetric = document.getElementById("spectralMetric");
  const spectralDetail = document.getElementById("spectralDetail");
  const splitLensSubtitle = document.getElementById("splitLensSubtitle");
  const filterBtns = [...document.querySelectorAll(".pair-filter-btn")];
  const presetBtns = [...document.querySelectorAll(".preset-btn")];
  const narrativePurposeInput = document.getElementById("narrativePurposeInput");
  const narrativePromiseInput = document.getElementById("narrativePromiseInput");
  const narrativeConsequenceText = document.getElementById("narrativeConsequenceText");
  const narrativeAssumptionsText = document.getElementById("narrativeAssumptionsText");
  const narrativeNonGoalsText = document.getElementById("narrativeNonGoalsText");
  const narrativeTensionBadge = document.getElementById("narrativeTensionBadge");
  const narrativeHeadline = document.getElementById("narrativeHeadline");
  const narrativeObservedSummary = document.getElementById("narrativeObservedSummary");
  const narrativeDialoguePrompt = document.getElementById("narrativeDialoguePrompt");
  const narrativeRefMeta = document.getElementById("narrativeRefMeta");
  const copyNarrativeBriefBtn = document.getElementById("copyNarrativeBriefBtn");
  let activeNarrative = { ...PRESET_NARRATIVES["showcase"] };
  let lastTensionBrief = null;
  let pairFilter = "all";

  function applyNarrativeInputs(narrative) {
    activeNarrative = { ...narrative };
    narrativePurposeInput.value = activeNarrative.stated_purpose || "";
    narrativePromiseInput.value = activeNarrative.promise || "";
    narrativeConsequenceText.textContent = activeNarrative.consequence_if_broken
      ? `Consequence if broken: ${activeNarrative.consequence_if_broken}`
      : "";
    narrativeAssumptionsText.textContent = Array.isArray(activeNarrative.assumptions) && activeNarrative.assumptions.length
      ? `Assumptions: ${activeNarrative.assumptions.join(" | ")}`
      : "";
    narrativeNonGoalsText.textContent = Array.isArray(activeNarrative.non_goals) && activeNarrative.non_goals.length
      ? `Non-goals: ${activeNarrative.non_goals.join(" | ")}`
      : "";
  }

  function esc(v) {
    return String(v ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;" }[c]));
  }

  function setActivePreset(presetKey) {
    for (const btn of presetBtns) {
      const active = btn.dataset.preset === presetKey;
      btn.classList.toggle("primary", active);
      btn.setAttribute("aria-pressed", String(active));
    }
  }

  function setPairFilter(next) {
    pairFilter = ["open", "closed", "error"].includes(next) ? next : "all";
    for (const btn of filterBtns) {
      const active = btn.dataset.filter === pairFilter;
      btn.setAttribute("aria-pressed", String(active));
      btn.classList.toggle("primary", active);
    }
  }

  function parseFlexibleStream(rawText) {
    const trimmed = String(rawText || "").trim();
    for (const line of trimmed.split(/\r?\n/)) {
      const s = line.trim();
      if (!s || s[0] !== "{") continue;
      try {
        const obj = JSON.parse(s);
        if (obj && !Array.isArray(obj) && Array.isArray(obj.assets)) {
          const assetWithNarrative = obj.assets.find((a) => a && a.narrative) || null;
          if (assetWithNarrative?.narrative) {
            applyNarrativeInputs(assetWithNarrative.narrative);
          } else if (obj.narrative) {
            applyNarrativeInputs(obj.narrative);
          }
        }
      } catch {}
    }
    const direct = parseJsonlStream(trimmed);
    if (direct.events.length > 0 || direct.gates.length > 0 || !trimmed) {
      return direct;
    }
    try {
      const parsed = JSON.parse(trimmed);
      const items = Array.isArray(parsed) ? parsed : [parsed];
      const normalized = items.map((item) => JSON.stringify(item)).join("\n");
      return parseJsonlStream(normalized);
    } catch {
      return direct;
    }
  }

  function normalizeEvents(events, fallbackCohort) {
    return events.map((ev, idx) => ({
      ...ev,
      cohort: ev.cohort || fallbackCohort,
      run_id: ev.run_id || ev.journey_id || `run-${idx + 1}`,
      journey_id: ev.journey_id || ev.run_id || `journey-${idx + 1}`,
      workflow_id: ev.workflow_id || "workflow",
      flow_id: ev.flow_id || "default",
      checkpoint_id: ev.checkpoint_id || ev.stage || `step-${idx + 1}`,
      outcome: ev.outcome || "ok",
      service: ev.service && ev.service.name ? ev.service : { name: "unknown" },
    }));
  }

  function matchesPairFilter(run) {
    if (pairFilter === "open") return run.openPairs.length > 0;
    if (pairFilter === "closed") return run.closedPairs.length > 0 && run.openPairs.length === 0 && run.errorPairs.length === 0;
    if (pairFilter === "error") return run.errorPairs.length > 0;
    return true;
  }

  function renderSplitLens(runs, cohort) {
    const totalRuns = runs.length;
    const openTotal = runs.reduce((acc, r) => acc + r.openPairs.length, 0);
    const closedTotal = runs.reduce((acc, r) => acc + r.closedPairs.length, 0);
    const errorTotal = runs.reduce((acc, r) => acc + r.errorPairs.length, 0);
    const explicitErrorSteps = runs.reduce((acc, r) => acc + r.steps.filter((s) => s.outcome === "failed" || s.outcome === "error").length, 0);
    const silentDrops = openTotal;

    splitLensSubtitle.textContent = `Cohort: ${cohort} · ${totalRuns} runs inspected · filter=${pairFilter}`;

    if (totalRuns === 0) {
      daylightMetric.textContent = "NO DATA";
      daylightMetric.style.color = "var(--warn)";
      daylightDetail.textContent = `Zero runs in cohort=${cohort}. Honest NO DATA refuses to infer green SLAs from synthetic runs.`;
      spectralMetric.textContent = "0 pairs observed";
      spectralMetric.style.color = "var(--warn)";
      spectralDetail.textContent = `Switch cohorts or load a comparison stream to inspect pair parity.`;
      return;
    }

    if (explicitErrorSteps === 0) {
      daylightMetric.textContent = `HTTP 200 · 0 Errors`;
      daylightMetric.style.color = "var(--ok)";
      daylightDetail.textContent = silentDrops > 0
        ? `Gateway saw ${totalRuns} nominal ingress completions while ${silentDrops} unclosed silent drop(s) escaped detection.`
        : `All ${totalRuns} runs returned nominal status codes cleanly.`;
    } else {
      daylightMetric.textContent = `${explicitErrorSteps} Explicit Error(s)`;
      daylightMetric.style.color = "var(--err)";
      daylightDetail.textContent = `Explicit failures surfaced at logs across ${totalRuns} run(s).`;
    }

    if (openTotal > 0) {
      spectralMetric.textContent = `open=${openTotal} · closed=${closedTotal}`;
      spectralMetric.style.color = "var(--gold)";
      spectralDetail.textContent = `${openTotal} unclosed seam(s) glowing amber alongside ${closedTotal} verified completions and ${errorTotal} error exit(s).`;
    } else if (errorTotal > 0) {
      spectralMetric.textContent = `error=${errorTotal} · closed=${closedTotal}`;
      spectralMetric.style.color = "var(--err)";
      spectralDetail.textContent = `Explicit interrupt/error closure captured (${errorTotal} error pair(s), 0 silent unclosed drops).`;
    } else {
      spectralMetric.textContent = `closed=${closedTotal} · open=0`;
      spectralMetric.style.color = "var(--ok)";
      spectralDetail.textContent = `Every ingress in cohort=${cohort} resolved 1:1 to a verified egress.`;
    }
  }

  function render(options = {}) {
    try {
      const cohort = cohortSelect.value;
      const parsed = parseFlexibleStream(jsonlInput.value);
      const events = normalizeEvents(parsed.events, cohort);
      const runs = projectJourneys(events, cohort);
      const visibleRuns = runs.filter(matchesPairFilter);
      const gates = projectGatesAndWaits(parsed.gates);
      const availableCohorts = [...new Set(events.map((e) => e.cohort))];
      renderSplitLens(runs, cohort);
      const effectiveNarrative = {
        ...activeNarrative,
        stated_purpose: narrativePurposeInput.value.trim() || activeNarrative.stated_purpose,
        promise: narrativePromiseInput.value.trim() || activeNarrative.promise,
      };
      const tension = evaluateNarrativeTension(effectiveNarrative, runs);
      const badgeClass =
        tension.tension === "aligned"
          ? "status-ok"
          : tension.tension === "broken_promise"
            ? "status-err"
            : "status-warn";
      narrativeTensionBadge.className = `pill ${badgeClass}`;
      narrativeTensionBadge.textContent = `tension=${tension.tension}`;
      narrativeHeadline.textContent = tension.headline;
      narrativeHeadline.style.color =
        tension.tension === "aligned"
          ? "var(--ok)"
          : tension.tension === "broken_promise"
            ? "var(--err)"
            : "var(--gold)";
      narrativeObservedSummary.textContent = tension.observedSummary;
      narrativeDialoguePrompt.textContent = tension.dialoguePrompt;
      const narrativeRefs = [...new Set(events.map((e) => e.narrative_ref || e.extensions?.narrative_ref).filter(Boolean))];
      narrativeRefMeta.textContent = `narrative_ref=${narrativeRefs[0] || effectiveNarrative.narrative_id || "inline"} · cohort=${cohort}`;
      lastTensionBrief = {
        schema_version: "panoramic.narrative_tension.v1",
        cohort,
        narrative: effectiveNarrative,
        evaluation: tension,
        run_count: runs.length,
        gate_count: gates.length,
      };
      const cohortEvents = events.filter((e) => e.cohort === cohort);
      const rolesObserved = [...new Set(cohortEvents.map((e) => e.boundary?.role || e.role).filter(Boolean))].sort();
      const closedWip = runs.reduce((acc, r) => acc + r.closedPairs.length, 0);
      const openWip = runs.reduce((acc, r) => acc + r.openPairs.length, 0);
      summaryLine.textContent = `events=${events.length} · gates=${parsed.gates.length} · skipped=${parsed.skippedLines} · cohort=${cohort} · showing=${visibleRuns.length}/${runs.length} runs · wip(open=${openWip}, closed=${closedWip}) · variety_roles=${rolesObserved.length}`;

      if (parsed.skippedLines > 0 && events.length === 0 && parsed.gates.length === 0) {
        renderFeedback.style.color = "var(--err)";
        renderFeedback.textContent = `Could not parse ${parsed.skippedLines} line(s) as panoramic.event.v1 or panoramic.gate.v1 JSONL.`;
      } else {
        const stamp = new Date().toLocaleTimeString([], { hour12: false });
        renderFeedback.style.color = parsed.skippedLines > 0 ? "var(--warn)" : "var(--ok)";
        renderFeedback.textContent = `Rendered ${visibleRuns.length} run(s) and ${gates.length} gate(s) at ${stamp}${parsed.skippedLines ? ` (${parsed.skippedLines} skipped)` : ""}`;
      }

      if (visibleRuns.length === 0) {
        const alt = availableCohorts.find((c) => c !== cohort);
        if (runs.length === 0 && alt) {
          runsRoot.innerHTML = `<p style="color:var(--soft);">No runs in cohort <code>${esc(cohort)}</code>, but <code>${esc(alt)}</code> has events. <button type="button" class="btn switch-cohort-btn" data-cohort="${esc(alt)}" style="margin-top:0.5rem;">Switch to ${esc(alt)} cohort</button></p>`;
          runsRoot.querySelector(".switch-cohort-btn")?.addEventListener("click", (ev) => {
            cohortSelect.value = ev.currentTarget.dataset.cohort;
            render({ source: "cohort-switch" });
          });
        } else if (runs.length === 0) {
          runsRoot.innerHTML = `<p style="color:var(--soft);">No runs found in cohort <code>${esc(cohort)}</code>. Switch cohort or load a sample stream.</p>`;
        } else {
          runsRoot.innerHTML = `<p style="color:var(--soft);">No runs match filter <code>${esc(pairFilter)}</code> in cohort <code>${esc(cohort)}</code>. Click <strong>All Pairs</strong> to reset.</p>`;
        }
      } else {
        runsRoot.innerHTML = visibleRuns.map((r) => `
          <div style="margin-bottom:1rem; padding:0.75rem; border-radius:8px; border:1px solid ${r.openPairs.length > 0 ? "rgba(241,122,54,0.5)" : "var(--border)"}; background:${r.openPairs.length > 0 ? "rgba(168,42,99,0.08)" : "transparent"};">
            <div><strong>${esc(r.workflowId)}</strong> (<code>${esc(r.flowId)}</code>)</div>
            <div style="color:var(--soft); font-size:0.84rem; margin-bottom:0.45rem;">journey=<code>${esc(r.journeyId)}</code> · run=<code>${esc(r.runId)}</code> · pairs: closed=${r.closedPairs.length} <span style="color:${r.openPairs.length > 0 ? "var(--gold)" : "inherit"}; font-weight:${r.openPairs.length > 0 ? "700" : "400"};">open=${r.openPairs.length}</span> error=${r.errorPairs.length}</div>
            <div class="table-wrap" style="margin-block:0;">
              <table>
                <thead><tr><th>Checkpoint</th><th>Role</th><th>Pair</th><th>Outcome</th><th>Dur (ms)</th><th>Wait (ms)</th></tr></thead>
                <tbody>
                  ${r.steps.map((s) => `
                    <tr>
                      <td><code>${esc(s.checkpointId)}</code></td>
                      <td>${esc(s.boundaryRole || "-")}</td>
                      <td><code>${esc(s.pairId || "-")}</code></td>
                      <td style="color:${s.outcome === "failed" || s.outcome === "error" ? "#e46876" : "#98bb6c"};">${esc(s.outcome)}</td>
                      <td>${s.durationMs ?? "-"}</td>
                      <td>${s.queueWaitMs ?? "-"}</td>
                    </tr>`).join("")}
                </tbody>
              </table>
            </div>
          </div>`).join("");
      }

      if (gates.length === 0) {
        gatesRoot.innerHTML = `<p style="color:var(--soft);">No <code>panoramic.gate.v1</code> stamps in current stream.</p>`;
      } else {
        gatesRoot.innerHTML = `
          <div class="table-wrap" style="margin-block:0;">
            <table>
              <thead><tr><th>Work Item</th><th>Gate</th><th>Owner</th><th>Dur (ms)</th><th>Wait (ms)</th></tr></thead>
              <tbody>
                ${gates.map((g) => `
                  <tr>
                    <td><code>${esc(g.workItemId)}</code></td>
                    <td><code>${esc(g.gateId)}</code></td>
                    <td>${esc(g.ownerRole)}</td>
                    <td>${g.durationMs}</td>
                    <td>${g.waitMs}</td>
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>`;
      }

      if (options.scrollToResults) {
        viewerResults?.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    } catch (err) {
      renderFeedback.style.color = "var(--err)";
      renderFeedback.textContent = `Render error: ${err?.message || String(err)}`;
    }
  }

  function loadPreset(lines, cohort) {
    cohortSelect.value = cohort;
    jsonlInput.value = lines.join("\n");
    render();
  }

  async function loadRemoteStream(url, cohort = "operational") {
    try {
      const resp = await fetch(url);
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      const text = await resp.text();
      cohortSelect.value = cohort;
      jsonlInput.value = text.trim();
      render();
    } catch {
      loadPreset([...MEDIA_LINES, ...PHALANX_LINES, ...GATE_LINES], cohort);
    }
  }

  const SHOWCASE_URL = "{{ '/assets/data/polyglot-showcase.jsonl' | relative_url }}";
  const PROOF_LAB_URL = "{{ '/assets/data/proof-lab.jsonl' | relative_url }}";
  const COMPARISON_URL = "{{ '/assets/data/with-vs-without.jsonl' | relative_url }}";
  const CCS_URL = "{{ '/assets/data/ccs-oracle-2025-12.jsonl' | relative_url }}";

  document.getElementById("loadSplitLensBtn").addEventListener("click", () => {
    setActivePreset("split-lens");
    applyNarrativeInputs(PRESET_NARRATIVES["split-lens"]);
    setPairFilter("open");
    loadRemoteStream(COMPARISON_URL, cohortSelect.value);
  });
  document.getElementById("loadShowcaseBtn").addEventListener("click", () => { setActivePreset("showcase"); applyNarrativeInputs(PRESET_NARRATIVES["showcase"]); setPairFilter("all"); loadRemoteStream(SHOWCASE_URL, cohortSelect.value); });
  document.getElementById("loadComparisonBtn").addEventListener("click", () => { setActivePreset("comparison"); applyNarrativeInputs(PRESET_NARRATIVES["comparison"]); setPairFilter("all"); loadRemoteStream(COMPARISON_URL, cohortSelect.value); });
  document.getElementById("loadProofLabBtn").addEventListener("click", () => { setActivePreset("proof-lab"); applyNarrativeInputs(PRESET_NARRATIVES["proof-lab"]); setPairFilter("all"); loadRemoteStream(PROOF_LAB_URL, cohortSelect.value); });
  document.getElementById("loadMixedBtn").addEventListener("click", () => { setActivePreset("mixed"); applyNarrativeInputs(PRESET_NARRATIVES["mixed"]); setPairFilter("all"); loadPreset([...MEDIA_LINES, ...PHALANX_LINES, ...GATE_LINES], "operational"); });
  document.getElementById("loadMediaBtn").addEventListener("click", () => { setActivePreset("media"); applyNarrativeInputs(PRESET_NARRATIVES["media"]); setPairFilter("all"); loadPreset([...MEDIA_LINES, ...GATE_LINES], "operational"); });
  document.getElementById("loadPhalanxBtn").addEventListener("click", () => { setActivePreset("phalanx"); applyNarrativeInputs(PRESET_NARRATIVES["phalanx"]); setPairFilter("all"); loadPreset(PHALANX_LINES, "control"); });
  document.getElementById("loadCcsBtn").addEventListener("click", () => { setActivePreset("ccs"); applyNarrativeInputs(PRESET_NARRATIVES["ccs"]); setPairFilter("all"); loadRemoteStream(CCS_URL, "control"); });
  narrativePurposeInput.addEventListener("input", () => render());
  narrativePromiseInput.addEventListener("input", () => render());
  copyNarrativeBriefBtn.addEventListener("click", async () => {
    if (!lastTensionBrief) return;
    const text = JSON.stringify(lastTensionBrief, null, 2);
    try { await navigator.clipboard.writeText(text); } catch {}
    copyNarrativeBriefBtn.textContent = "Copied Tension Brief!";
    setTimeout(() => { copyNarrativeBriefBtn.textContent = "Copy Agent Tension Brief (JSON)"; }, 1500);
  });
  for (const btn of filterBtns) {
    btn.addEventListener("click", () => {
      setPairFilter(btn.dataset.filter);
      render();
    });
  }
  document.getElementById("renderBtn").addEventListener("click", () => render({ scrollToResults: true }));
  cohortSelect.addEventListener("change", () => render());
  jsonlFile.addEventListener("change", async () => {
    const file = jsonlFile.files?.[0];
    if (!file) return;
    jsonlInput.value = await file.text();
    render({ scrollToResults: true });
  });

  const params = new URLSearchParams(window.location.search);
  const initialCohort = params.get("cohort") === "control" ? "control" : "operational";
  const initialPreset = params.get("preset");
  const initialFilter = params.get("filter");
  setPairFilter(initialFilter || (initialPreset === "split-lens" ? "open" : "all"));
  if (initialPreset === "split-lens") {
    setActivePreset("split-lens");
    applyNarrativeInputs(PRESET_NARRATIVES["split-lens"]);
    loadRemoteStream(COMPARISON_URL, initialCohort);
  } else if (initialPreset === "comparison") {
    setActivePreset("comparison");
    applyNarrativeInputs(PRESET_NARRATIVES["comparison"]);
    loadRemoteStream(COMPARISON_URL, initialCohort);
  } else if (initialPreset === "proof-lab") {
    setActivePreset("proof-lab");
    applyNarrativeInputs(PRESET_NARRATIVES["proof-lab"]);
    loadRemoteStream(PROOF_LAB_URL, initialCohort);
  } else if (initialPreset === "mixed") {
    setActivePreset("mixed");
    applyNarrativeInputs(PRESET_NARRATIVES["mixed"]);
    loadPreset([...MEDIA_LINES, ...PHALANX_LINES, ...GATE_LINES], initialCohort);
  } else if (initialPreset === "media") {
    setActivePreset("media");
    applyNarrativeInputs(PRESET_NARRATIVES["media"]);
    loadPreset([...MEDIA_LINES, ...GATE_LINES], initialCohort);
  } else if (initialPreset === "phalanx") {
    const phalanxCohort = params.has("cohort") ? initialCohort : "control";
    setActivePreset("phalanx");
    applyNarrativeInputs(PRESET_NARRATIVES["phalanx"]);
    loadPreset(PHALANX_LINES, phalanxCohort);
  } else if (initialPreset === "ccs") {
    const ccsCohort = params.has("cohort") ? initialCohort : "control";
    setActivePreset("ccs");
    applyNarrativeInputs(PRESET_NARRATIVES["ccs"]);
    loadRemoteStream(CCS_URL, ccsCohort);
  } else {
    setActivePreset("showcase");
    applyNarrativeInputs(PRESET_NARRATIVES["showcase"]);
    loadRemoteStream(SHOWCASE_URL, initialCohort);
  }
</script>
