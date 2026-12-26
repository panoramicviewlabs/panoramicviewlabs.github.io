---
layout: default
title: "Phalanx Duel: Pipeline & Telemetry Board"
description: "Watch telemetry pulse across Phalanx Duel's 4 layers to derive players, MCTS bot decisions, nested phases, and the 2x4 board live."
---

{% include view_nav.html %}

<section class="hero">
  <p class="eyebrow">Live Case Study · Event-Sourced Layer Telemetry</p>
  <h1>Phalanx Duel <span class="headline-ember">Pipeline &amp; Telemetry-Derived Board</span></h1>
  <p class="lede">
    Can you derive every player's health, board shape, active phase, and bot MCTS decisions purely from telemetry pulsing across system layers? Step through this live playthrough (or load your own <code>panoramic.jsonl</code>) to watch signals move across Client/Bot, MatchActor, Engine State Machine, and Ledger while constructing the dual 2x4 arena below.
  </p>
  <div class="cta-row">
    <a class="btn primary" href="#phalanxVisualizer">Jump to Live Playthrough</a>
    <a class="btn" href="#purpose-walkthrough">Purpose-to-Signal Walkthrough</a>
    <a class="btn" href="#phalanx-video-heading">Watch 16:9 Demo + Short</a>
    <a class="btn" href="https://www.just3ws.com/2026/12/23/deriving-a-game-board-and-bot-decisions-from-layer-telemetry.html" target="_blank" rel="noopener">Read Companion Essay</a>
    <a class="btn" href="{{ '/4d-plus/' | relative_url }}">Back to 4D+ Orbit</a>
  </div>
</section>

<div id="phalanxVisualizer"></div>

<section class="video-stage" aria-labelledby="phalanx-video-heading">
  <h2 id="phalanx-video-heading" style="margin-top:0;">Video Walkthrough: Deriving a Phalanx Duel Board From Layer Telemetry</h2>
  <p class="section-lead">Follow a live playthrough from blank `2x4` silhouettes through MCTS bot decisions, gate interrupts, combat cascade overflow, and 682 folded real MatchActor records.</p>
  <figure class="demo-video">
    <video controls preload="metadata" playsinline poster="{{ '/assets/video/phalanx-duel-layer-telemetry-poster.png' | relative_url }}">
      <source src="{{ '/assets/video/phalanx-duel-layer-telemetry-16x9.mp4' | relative_url }}" type="video/mp4">
      <track kind="captions" src="{{ '/assets/video/phalanx-duel-layer-telemetry-16x9.vtt' | relative_url }}" srclang="en" label="English captions" default>
      Your browser does not support HTML5 video. <a href="{{ '/assets/video/phalanx-duel-layer-telemetry-16x9.mp4' | relative_url }}">Download 16:9 Walkthrough (MP4)</a>.
    </video>
    <figcaption class="meta">16:9 Deep Dive (56s) · <a href="https://youtu.be/PY3MDLjjV0A" target="_blank" rel="noopener">Watch on YouTube</a> · <a href="https://youtube.com/shorts/zmAAIAcNEX8" target="_blank" rel="noopener">Watch 9:16 Short</a> (<a href="{{ '/assets/video/short-phalanx-duel-board-derived-9x16.mp4' | relative_url }}">MP4</a>) · <a href="https://www.just3ws.com/2026/12/23/deriving-a-game-board-and-bot-decisions-from-layer-telemetry.html" target="_blank" rel="noopener">Companion Essay on just3ws.com</a> · Narration by Mike Hall (synthesized voice).</figcaption>
  </figure>
</section>

<section aria-labelledby="phalanx-how-heading">
  <h2 id="phalanx-how-heading">How This Telemetry Map Works Without Cheating</h2>
  <div class="cards cols-2">
    <article class="card">
      <p class="card-tag">Pure Event-Sourced Derivation</p>
      <h3>Board Shape Comes From Signals, Not Cached State</h3>
      <p>The 2x4 boards start completely blank. Every card deployed, promoted, damaged, or destroyed on the canvas is computed strictly by folding <code>match.bootstrap</code>, <code>game.deploy</code>, <code>game.combat.step</code>, and <code>game.reinforce.action</code> up to your active time cursor.</p>
    </article>
    <article class="card">
      <p class="card-tag">Bot Telemetry Transparency</p>
      <h3>Seeing MCTS Decisions Before Engine Commit</h3>
      <p>Before <code>MatchActor</code> applies a bot turn, <code>computeBotAction</code> emits a <code>bot.decision</code> record carrying strategy, tier, seed, MCTS iteration budget, candidate rollout scores, and the target column so bot intent lights up the board before state commits.</p>
    </article>
  </div>
</section>

<section id="purpose-walkthrough" aria-labelledby="purpose-walkthrough-heading">
  <h2 id="purpose-walkthrough-heading">Studio Workbench Walkthrough: What <code>/demo/panoramic</code> Proves &amp; Where Purpose Lives</h2>
  <p class="section-lead">When running Phalanx Duel locally beside <code>https://phalanxduel.localhost/demo/panoramic</code>, the cockpit isn't charting gateway traffic counts. It is reading <code>logs/panoramic.jsonl</code> via <code>panoramic-aggregator.mjs</code> and testing whether runtime behavior still honors the six truths where the game's purpose is actually embedded.</p>

  <div class="cards cols-2" style="margin-bottom:1.25rem;">
    <article class="card">
      <p class="card-tag">Local Workbench Architecture</p>
      <h3>What <code>https://phalanxduel.localhost/demo/panoramic</code> Is</h3>
      <p><code>scripts/demo-cockpit-server.mjs</code> serves the dark-observatory HTML UI on <code>127.0.0.1:3333</code> while <code>scripts/panoramic-aggregator.mjs</code> tails <code>panoramic.event.v1</code> envelopes produced by <code>server/src/observability/panoramic.ts</code> (<code>toPanoramicEventV1()</code>). Every second it computes closed <code>ingress -&gt; egress</code> pairs, flags <code>&gt;5s</code> open handoffs as orphaned, isolates fail-closed rule rejections, checks SHA-256 <code>state_hash</code> continuity across <code>combat.resolution</code>, and deep-links <code>otel_trace_id</code> into Jaeger.</p>
    </article>
    <article class="card">
      <p class="card-tag">POSIWID + Embedded Contracts</p>
      <h3>What Phalanx Duel Revealed as Important</h3>
      <p>Instrumenting a deterministic strategy duel revealed six invariants where real system purpose resides: (1) HTTP login means nothing until bound to a live WebSocket seat; (2) deals must preserve fog-of-war redaction; (3) illegal packets must fail closed without nudging <code>state_hash</code>; (4) external consumers must reconstruct the <code>2x4</code> board purely from emitted turn payloads; (5) MCTS bot reasoning must emit before actor admission; and (6) tab reloads must re-sync exact sequence order.</p>
    </article>
  </div>

  <div class="table-wrap">
    <table>
      <thead>
        <tr>
          <th>Embedded Purpose</th>
          <th>Source Anchor / Seam</th>
          <th><code>panoramic.event.v1</code> + OTel Signals</th>
          <th>Live Cockpit Proof Card &amp; Invariant</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>1. Bound HTTP -&gt; WS Identity</strong></td>
          <td><code>server/src/routes/auth.ts:417,566,935</code> -&gt; <code>ws-handler.ts:209</code></td>
          <td><code>auth.authenticate</code>, <code>auth.session_bind</code>, <code>ws.session</code> + <code>ws_session_id</code>, <code>otel.trace_id</code></td>
          <td><strong>Card #1 (Proven):</strong> Auth closes <code>1:1</code> with <code>0</code> &gt;5s orphans and binds to WebSocket.</td>
        </tr>
        <tr>
          <td><strong>2. Redacted Deterministic Bootstrap</strong></td>
          <td><code>server/src/ws-handler.ts:390,640,745-835</code></td>
          <td><code>match.bootstrap</code> (<code>match.create.ingress -&gt; egress</code> / <code>JOIN_FAILED</code>)</td>
          <td><strong>Card #2 (Proven):</strong> Human + bot seats bind fast with fog-of-war redacted deals.</td>
        </tr>
        <tr>
          <td><strong>3. Fail-Closed Illegal Move Guard</strong></td>
          <td><code>server/src/match-actor.ts:651-671</code> -&gt; <code>panoramic.ts:322-354</code></td>
          <td><code>turn.action</code> with <code>gate: { gate_id: 'validate-action', disposition: 'rejected' }</code> + <code>err.action_rejected</code></td>
          <td><strong>Card #3 (Guard Proven):</strong> Verdict flips <code>INTERRUPTED</code> (<code>ILLEGAL_ACTION</code>) while <strong>Hash-Chain stays <code>VERIFIED</code> (<code>0</code> breaks)</strong>.</td>
        </tr>
        <tr>
          <td><strong>4. External Board &amp; Hash Continuity</strong></td>
          <td><code>server/src/match-actor.ts:610-650</code> -&gt; <code>panoramic.ts:259-315</code></td>
          <td><code>combat.resolution</code> carrying <code>state_hash_before/after</code>, <code>turn_hash</code>, <code>sequence_number</code>, structured <code>PhalanxEvent</code></td>
          <td><strong>Card #4 (Verified):</strong> Sequential SHA-256 chain links increment with zero drift; board folds from events alone.</td>
        </tr>
        <tr>
          <td><strong>5. Pre-Commit Bot Intent Transparency</strong></td>
          <td><code>server/src/match-actor.ts:610-624</code> (<code>computeBotAction</code>)</td>
          <td>Checkpoint <code>bot.decision</code> emitted ahead of <code>turn.action</code> + <code>combat.resolution</code></td>
          <td><strong>Card #5 (Pipeline Paired):</strong> MCTS strategy, seed, and rollouts precede authoritative validation.</td>
        </tr>
        <tr>
          <td><strong>6. Lossless Recovery &amp; Spectator Scope</strong></td>
          <td><code>server/src/ws-handler.ts:205-415</code></td>
          <td><code>match.recovery</code> (<code>match.rejoin.ingress -&gt; egress</code>), <code>match.spectate</code></td>
          <td><strong>Card #6 (Proven):</strong> Reloading mid-duel resyncs exact <code>state_hash</code> and phase with no hidden deck leak.</td>
        </tr>
      </tbody>
    </table>
  </div>

  <div class="cards cols-2" style="margin-top:1.25rem;">
    <article class="card">
      <p class="card-tag">Cohort Discipline (Control vs. Operational)</p>
      <h3>Keeping QA Runs Separate From Real Play</h3>
      <p>In <code>toPanoramicEventV1()</code>, records stamped with a harness <code>qa_run_id</code> are tagged <code>cohort: "control"</code>, while live localhost/browser turns carry <code>cohort: "operational"</code>. Automated verification proves boundary geometry without contaminating live gameplay signals.</p>
    </article>
    <article class="card">
      <p class="card-tag">Compare Cold vs. Instrumented</p>
      <h3>Why Contrast With Chicago Code Camp Matters</h3>
      <p>On <a href="{{ '/ccs/' | relative_url }}">Chicago Code Camp (<code>/ccs/</code>)</a>, uninstrumented templates and routes had to be reconstructed forensically from decade-old logs via <code>panoramic log-project</code> and <code>panoramic diff</code>. On Phalanx Duel, every load-bearing contract declares its own boundary truth live as you play.</p>
    </article>
  </div>
</section>

<script type="module">
  import { mountPhalanxVisualizer } from "{{ '/assets/js/panoramic-phalanx.js' | relative_url }}";
  mountPhalanxVisualizer(document.getElementById("phalanxVisualizer"), {
    realMatchUrl: "{{ '/assets/data/phalanx-real-match.jsonl' | relative_url }}"
  });
</script>
