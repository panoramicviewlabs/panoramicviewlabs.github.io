---
layout: default
title: Agent Integration & Sensemaking Guide
description: Practical guide for AI agents integrating with Pavel across harnesses to derive candidate ingress, egress, interrupt, and shared state-transition instrumentation grounded in production reality.
---

<section class="hero">
  <p class="eyebrow">Named Agent Integration · Human-Led Sensemaking</p>
  <h1>Integrating Agents With Pavel for System Sensemaking</h1>
  <p class="lede">
    AI agents can explore discrete workflows alongside a human engineer, surface hidden gaps between expectation and production telemetry, and derive concrete <code>ingress</code>, <code>egress</code>, interrupt, and state-transition candidates without inventing disconnected abstractions.
  </p>
  <div class="cta-row">
    <a class="btn primary" href="https://github.com/panoramicviewlabs/spec/blob/main/docs/agent-sensemaking-guide.md" target="_blank" rel="noopener">Canonical Spec Guide</a>
    <a class="btn" href="{{ '/cookbook/' | relative_url }}">Zero-SDK Cookbook</a>
    <a class="btn" href="{{ '/with-vs-without/' | relative_url }}">With vs. Without</a>
  </div>
</section>

<h2>1. Install &amp; Connect Any Named Agent to Pavel</h2>

<p>Install the canonical skills directly from GitHub or HTTP discovery into your coding agent harness:</p>

<pre><code># Agent Skills CLI (skills.sh)
npx skills add panoramicviewlabs/spec

# Claude Code plugin marketplace
/plugin marketplace add panoramicviewlabs/spec
/plugin install panoramic-view@panoramicviewlabs</code></pre>

<p>Agents running under <strong>Antigravity (<code>agy</code>)</strong>, <strong>Codex CLI (<code>codex</code>)</strong>, <strong>Claude Code (<code>claude</code>)</strong>, <strong>Gemini CLI (<code>gm</code>)</strong>, or <strong>Oh-My-Pi (<code>zomp</code>)</strong> share one operational contract (<a href="{{ '/.well-known/skills/index.json' | relative_url }}">skills discovery index</a>) and a nine-seat collaborating role boundary with clear delineation between static topology and live runtime calibration:</p>

<ul>
  <li><strong>Shared Role Skill (<code>.agents/skills/panoramic-view/SKILL.md</code>):</strong> Defines <strong>Pavel</strong>'s read-only guardrails, cohort rules, and candidate derivation protocol cleanly across harnesses.</li>
  <li><strong>Pavel vs. System Cartographer Delineation:</strong> <strong>System Cartographer</strong> owns static/implemented topology (Groma C4 containers, Conway planes, Graphify AST paths), whereas <strong>Pavel</strong> owns dynamic execution signals (<code>panoramic.event.v1</code>, <code>control</code> vs. <code>operational</code> cohorts, <code>NO DATA</code> invariants, and Three-Account narrative diffs).</li>
  <li><strong>Collaborating Nine-Seat Roster:</strong> Paired with <strong>Human Operator</strong> (one-way-door authority), <strong>Seam &amp; Provenance Analyst</strong> (source grounding), <strong>Canon &amp; Contract Arbiter</strong> (schemas &amp; semconv), <strong>Boundary &amp; Privacy Auditor</strong> (PHI/cardinality hygiene), <strong>Adversarial Skeptic</strong> (counterexample &amp; over-stitching challenge), <strong>Verification Gatekeeper</strong> (CI &amp; Z3 checks), and <strong>Council Steward</strong> (quorum pacing &amp; Careful Bonsai Pruning). See the <a href="https://github.com/panoramicviewlabs/spec/blob/main/docs/agent-sensemaking-guide.md#1-connecting-named-agents-to-pavel-and-pvl-tooling" target="_blank" rel="noopener">full delineation table in <code>spec</code></a>.</li>
  <li><strong>Schemas &amp; Semconv (<code>panoramicviewlabs/spec</code>):</strong> Binds recommendations to Draft 2020-12 contracts (<code>panoramic.event.v1</code>, <code>panoramic.catalog.v1</code>, <code>panoramic.gate.v1</code>, <code>panoramic.proof.v1</code>).</li>
  <li><strong>Feedback &amp; Recommendations (<code>zdots-ctx</code> / <code>ctx-mcp</code> / <code>zdots-issue</code>):</strong> Hydrates prior lessons, files friction tagged by <code>--reporter</code>, and inspects <code>zdots-ctx recommend</code> alongside <code>~/.config/adots/handoffs/</code>.</li>
</ul>

<div class="diagram-frame" style="margin-block: 1.25rem 1.75rem;">
  <img src="{{ '/assets/diagrams/agent-role-lift-and-tensions.svg' | relative_url }}" alt="Counterbalancing role architecture showing strengths and blind-spot checks across Human Operator, Council Steward, Seam and Provenance Analyst, System Cartographer, Pavel, Boundary and Privacy Auditor, Adversarial Skeptic, Canon and Contract Arbiter, and Verification Gatekeeper." />
</div>

<h2>2. Sensemaking Discrete Workflows: Finding Candidate Seams</h2>

<ol>
  <li><strong>Start with conversation and stated narrative:</strong> Capture or load the workflow's <code>narrative</code> contract (<code>stated_purpose</code>, <code>promise</code>, <code>consequence_if_broken</code>, <code>acceptable_interrupts</code> in <code>panoramic.catalog.v1</code>) so the reason the process exists is explicit before inspecting runtime mechanics.</li>
  <li><strong>Inspect implemented reality via Groma and Graphify:</strong> Run <code>groma scan --plain</code>, <code>groma lint --plain</code>, and <code>groma find</code> to locate C4 containers, Conway ownership boundaries, and flows; run <code>graphify query --dfs</code>, <code>graphify path</code>, and <code>graphify affected</code> on <code>graphify-out/graph.json</code> to verify real AST call paths (<code>EXTRACTED</code> vs. <code>INFERRED</code>) and blast radius alongside live OTLP spans (<code>panoramic otel-project</code>, linked via <code>panoramic.narrative.ref</code>).</li>
  <li><strong>Evaluate stated narrative vs. observed tension:</strong> Compare what the process says it exists to guarantee against runtime reality (<code>panoramic.narrative.tension</code>: <code>aligned</code>, <code>broken_promise</code>, <code>unaccounted_delay</code>, <code>silent_drift</code>, <code>stale_narrative</code>) so human and agent can discuss whether the code broke its promise or the narrative itself drifted.</li>
  <li><strong>Target the shared state-transition seam:</strong> When a process transitions from <code>State A</code> to <code>State B</code>, the validated state change is both the closure of <code>State A</code> and the <strong><code>ingress</code> to <code>State B</code></strong>. Carrying <code>journey_id</code>, <code>run_id</code>, and <code>correlation_id</code> across that shared commit seam prevents failures between states from vanishing.</li>
  <li><strong>Classify interrupts and errors explicitly:</strong> Model early cancellations, timeouts, dead-letters, and human hold gates with <code>boundary.role = "error"</code> or <code>gate.disposition</code> (<code>held</code>, <code>deferred</code>, <code>rejected</code>, <code>failed</code>).</li>
</ol>

<h2>3. One Ingress Per Egress in a Pair (Distributed Goal Invariant)</h2>

<div class="cards" style="grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));">
  <div class="card">
    <h3>Multiple Paths Share <code>journey_id</code></h3>
    <p>A real process can accept multiple distinct ingresses (web, webhook, CLI backfill) and terminate at multiple egresses or interrupts aligned to the same business goal. Share <code>panoramic.journey.id</code> across the lifecycle, while issuing a dedicated <code>pair_id</code> per resolved ingress-to-egress instance.</p>
  </div>
  <div class="card">
    <h3>Strict <code>1:1</code> Default Per <code>pair_id</code></h3>
    <p><code>panoramic.v_boundary_pairs</code> evaluates seam closure per <code>boundary_pair_id</code> (one <code>ingress</code> paired to one <code>egress</code> or <code>error</code>). For distributed egress decisions, keep one outer <code>1:1</code> pair around the goal and spawn nested child runs (<code>parent_run_id</code>, shared <code>correlation_id</code>, child <code>pair_id</code> per branch), using <strong>OTel Span Links</strong> when <code>N:1</code> batching or quorum joins occur.</p>
  </div>
</div>

<h2>4. Anchoring Recommendations &amp; Classic Extensions</h2>

<ul>
  <li>Pin every candidate boundary or gate to verified <code>path:start_line..end_line</code> anchors via <code>panoramic.catalog.v1</code> (<code>lifecycle: "candidate"</code>) and check parity with <code>panoramic verify catalog</code>; draft architectural flows in <code>groma</code> (<code>groma draft</code> -&gt; <code>groma accept</code>).</li>
  <li>Validate state-transition completeness using Z3 (<code>panoramic verify z3</code>) and prototype boundary emission via stock OTLP attributes (<code>panoramic otel-project</code>) before introducing package dependencies.</li>
  <li>Apply tail-based sampling (retaining <code>100%</code> of <code>control</code>, error, and unclosed pairs), dead-man timeout sweepers, and static-to-runtime process-mining diffs to catch silent production drift early.</li>
  <li>Record verified patterns with <code>zdots-ctx add-lesson</code> and open gaps via <code>zdots-issue --reporter &lt;agent&gt;</code> so subsequent human and agent sessions build on a verified map.</li>
</ul>

<h2>5. Evidence-Gated Work Loop for Reliable Agent Environments</h2>

<p>Earning trust around coding agents is a <strong>work loop with evidence gates</strong>, not a linear ladder where confidence rises automatically just because steps finished. Inspired by Lauren Tan's AI Engineer CODE talk (<a href="https://www.youtube.com/watch?v=O_zcc6Xl12g" target="_blank" rel="noopener">All Code Is Slop (Except Mine)</a>) and aligned with Panoramic View's three truth accounts, strengthen the surrounding environment first and route every miss back to the map or check:</p>

<figure class="diagram">
  <img src="{{ '/assets/diagrams/evidence-gated-work-loop.svg' | relative_url }}" alt="Evidence-gated work loop moving from Frame, Map, Check, and Observe into an Evidence Gate that routes to Widen Automation, Human Judgment, or Revise Map or Check." />
  <figcaption>Understand -> make checkable -> inspect -> expand carefully, with an explicit loop back to re-map or update checks whenever evidence disagrees.</figcaption>
</figure>

<ol>
  <li><strong>Frame:</strong> Clarify what the actor is trying to do and ask what part of the stated framing might be wrong before instrumenting or changing code. Compare intended workflow with implementation and runtime reality.</li>
  <li><strong>Map:</strong> Connect the intended path to the implemented path (or for web surfaces, connect page purpose, breadcrumbs, section anchors, related work, and return paths).</li>
  <li><strong>Check:</strong> Turn repeated corrections into schemas, tests, lint rules with clear fix guidance, shared landmarks, or seam boundaries rather than another prose instruction agents must remember.</li>
  <li><strong>Observe:</strong> Inspect real runtime artifacts: screenshots across viewports (<code>1440px</code>/<code>390px</code>/<code>320px</code>), keyboard/zoom/overflow telemetry, trace waterfalls (<code>cohort=control</code> vs. <code>operational</code>), and explicit gate dispositions (<code>held</code>, <code>deferred</code>, <code>rejected</code>, <code>failed</code>, and <code>NO DATA</code>).</li>
  <li><strong>Evidence Gate -&gt; Widen, Judge, or Revise:</strong> Widen automation only across checked, observable scope. Route ambiguity and consequential one-way doors to <strong>Human Judgment</strong>. When evidence disagrees or new failures surface, loop back explicitly to <strong>Revise the Map or Check</strong>.</li>
</ol>

<p><strong>Discipline on critique and prompts:</strong> Treat second-model review and brainstorming prompts (such as adversarial critique or hypothetical targets from derivative summaries) as leads to investigate, never as evidence. Accept changes only when source code, contracts, traces, tests, and proofs agree.</p>
