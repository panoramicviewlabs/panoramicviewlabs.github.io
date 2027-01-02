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

<div class="diagram-frame" style="margin-block: 1.25rem 1.25rem;">
  <img src="{{ '/assets/diagrams/agent-role-lift-and-tensions.svg' | relative_url }}" alt="Counterbalancing role architecture showing strengths and blind-spot checks across Human Operator, Council Steward, Seam and Provenance Analyst, System Cartographer, Pavel, Boundary and Privacy Auditor, Adversarial Skeptic, Canon and Contract Arbiter, and Verification Gatekeeper." />
</div>

<p class="section-lead">When all roles agree uncritically, the blades lie flat and generate zero lift. Pairing opposing strengths exposes each role's blind spots:</p>

<div class="table-wrap" style="margin-bottom: 1.75rem;">
  <table>
    <thead>
      <tr>
        <th>Role</th>
        <th>Superpower (What It Scoops Up)</th>
        <th>Inherent Failure Mode (When Flat / Unchecked)</th>
        <th>Checked By (Counter-Type)</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Human Operator</strong></td>
        <td>Somatic stakes, exogenous novelty, one-way-door judgment</td>
        <td><strong>The words gap</strong> without exact formalisms or proof</td>
        <td><strong>Adversarial Skeptic</strong>, <strong>Pavel</strong>, <strong>Verification Gatekeeper</strong></td>
      </tr>
      <tr>
        <td><strong>Council Steward</strong></td>
        <td>Minimal quorum, proportional pacing (<em>Via Negativa</em>), Bonsai Pruning</td>
        <td>Smoothing over real dissent into premature agreement</td>
        <td><strong>Canon &amp; Contract Arbiter</strong>, <strong>Human Operator</strong></td>
      </tr>
      <tr>
        <td><strong>System Cartographer</strong></td>
        <td>Static C4 topology, Conway planes, Graphify AST paths</td>
        <td>Sees theoretical or dead paths; blind to live waits and traffic</td>
        <td><strong>Pavel</strong> (exposes shadow/dead routes in live telemetry)</td>
      </tr>
      <tr>
        <td><strong>Pavel</strong> (<code>PVL</code>)</td>
        <td>Runtime cohorts (<code>control</code> vs. <code>operational</code>), silent HTTP-200 drops, diffs</td>
        <td>Confusing small or skewed samples with structural truth</td>
        <td><strong>Adversarial Skeptic</strong>, <strong>System Cartographer</strong></td>
      </tr>
      <tr>
        <td><strong>Seam &amp; Provenance Analyst</strong></td>
        <td>Primary files, historical transcripts, natural structural joints</td>
        <td>Hoarding archival volume into context bloat</td>
        <td><strong>Council Steward</strong> (<code>Careful Bonsai Pruning</code>)</td>
      </tr>
      <tr>
        <td><strong>Boundary &amp; Privacy Auditor</strong></td>
        <td>Secret/PHI scrubbing, low-cardinality metrics, TMI safety</td>
        <td>Over-suppressing useful diagnostic clues into silence</td>
        <td><strong>Pavel</strong>, <strong>Council Steward</strong></td>
      </tr>
      <tr>
        <td><strong>Adversarial Skeptic</strong></td>
        <td>Exposing over-stitching, Goodhart drift, stale narrative specs</td>
        <td>Analysis paralysis / pure critique with no forward slice</td>
        <td><strong>Verification Gatekeeper</strong> (forces testable assertions)</td>
      </tr>
      <tr>
        <td><strong>Canon &amp; Contract Arbiter</strong></td>
        <td>Draft 2020-12 schemas, semconv invariants, contract halts</td>
        <td><code>Map != Territory</code>: guarding outdated specs after reality shifts</td>
        <td><strong>Adversarial Skeptic</strong>, <strong>Pavel</strong></td>
      </tr>
      <tr>
        <td><strong>Verification Gatekeeper</strong></td>
        <td>Deterministic CI, <code>Z3 unsat</code>, replay hashes, Playwright checks</td>
        <td>Certifying mocked green rituals (<strong>cargo-cult passing</strong>)</td>
        <td><strong>Adversarial Skeptic</strong>, <strong>Boundary &amp; Privacy Auditor</strong></td>
      </tr>
    </tbody>
  </table>
</div>

<h2>2. Sensemaking Discrete Workflows: Finding Candidate Seams</h2>

<ol>
  <li><strong>Start with conversation and stated narrative:</strong> Capture or load the workflow's <code>narrative</code> contract (<code>stated_purpose</code>, <code>promise</code>, <code>consequence_if_broken</code>, <code>acceptable_interrupts</code> in <code>panoramic.catalog.v1</code>) so the reason the process exists is explicit before inspecting runtime mechanics.</li>
  <li><strong>Inspect implemented reality via Groma and Graphify:</strong> When <code>groma/</code> is initialized, run <code>groma scan --plain</code>, <code>groma lint --plain</code>, and <code>groma find</code> to locate C4 containers, Conway ownership boundaries, and flows; on cold or unmapped repos (since <code>groma init</code> requires interactive scanner selection), run <code>graphify update .</code> and <code>panoramic catalog-export</code> for an AST-grounded directory baseline, then run <code>graphify query --dfs</code>, <code>graphify path</code>, and <code>graphify affected</code> alongside direct sweeps of declarative routes, DSLs, and behavioral specs (<code>.feature</code>, views) where AST extractors emit zero symbols.</li>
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

<h2>First-Principles Vocabulary: From Intuition to Conceptual Scaffolding</h2>
<p>Before running probes or writing schemas, Panoramic View separates lived engineering habits into discrete handles so human teams and AI collaborators know what each word points to in the real system. For the full essay, live session, and rewatch prep, see <a href="https://www.just3ws.com/2026/12/31/pushing-past-intuition-to-shared-definition.html" target="_blank" rel="noopener">Pushing Past Intuition to Shared Definition</a> (<a href="https://youtu.be/NsLPOy8A46s" target="_blank" rel="noopener">Dec 31 live recording</a> &middot; <a href="https://youtu.be/Tl7yEyPeGxM" target="_blank" rel="noopener">4-minute voice-model preview</a>), the <a href="https://www.just3ws.com/series/studio-workbench/2026-retrospective/research-plan/" target="_blank" rel="noopener">2026 Retrospective Research Plan</a> (<a href="https://youtu.be/i50h_ZULCp8" target="_blank" rel="noopener">14m Supercut of Supercuts</a> &middot; <a href="https://www.just3ws.com/series/studio-workbench/2026-retrospective/visual-lab/" target="_blank" rel="noopener">Dynamic Visual Lab</a> &middot; <a href="https://youtu.be/imybshTIpus" target="_blank" rel="noopener">3m 45s brief</a> &middot; <a href="https://www.just3ws.com/2026/12/31/2026-retrospective-from-tokens-to-ontology.html" target="_blank" rel="noopener">essay</a>), the <a href="https://www.just3ws.com/2026/12/31/ontology-shared-meaning-and-panoramic-view.html" target="_blank" rel="noopener">Signal &amp; Noise Ontology synthesis</a>, <a href="https://www.just3ws.com/2026/12/31/from-actor-journeys-to-unspoken-angles.html" target="_blank" rel="noopener">New Year's Day iteration prep</a>, and interactive <a href="https://www.just3ws.com/panoramic-view/perspective-and-silence/" target="_blank" rel="noopener">Perspective &amp; Silence Visual Lab</a>.</p>
<div class="cards cols-2">
  <article class="card">
    <h3>The Words Gap</h3>
    <p>Having reliable operational instinct before having discrete names for why the habit works. Without names, every discussion and AI prompt re-derives the same rules from scratch.</p>
  </article>
  <article class="card">
    <h3>Shared Semantic Library &amp; Boundary Objects</h3>
    <p>Teams with different incentives do not need identical viewpoints. They need mutual awareness of definitions and concrete boundary objects (diagrams, schemas, dossiers) anchored to system reality so gateway <code>HTTP 200</code> is never confused with settled work.</p>
  </article>
  <article class="card">
    <h3>Actor Journeys &amp; Decision Intersections</h3>
    <p>Follow what a person, webhook, or AI agent actually tries to finish end to end, then map where that usage path intersects gates, rules, flags, and state transitions. Those real embedded paths form <strong>Conceptual Scaffolding</strong>.</p>
  </article>
  <article class="card">
    <h3>Survivorship Bias &amp; Absence as Signal</h3>
    <p>Like Abraham Wald inspecting WWII bombers where the bullet holes were not, gateway logs and passing mocks mostly measure survivors. Pairing every ingress start with an explicit egress completion makes missing outcomes queryable.</p>
  </article>
</div>
