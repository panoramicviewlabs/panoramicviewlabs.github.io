---
layout: default
title: "4D+ Perspective: Time, Cohorts & Proofs"
description: "Why flat 2D charts and static 3D maps miss silent failures: rotate distributed workflows across space, causal time, cohorts, and truth planes."
image: /assets/images/pvl-og-card.png
---

{% include view_nav.html %}

<section class="hero">
  <p class="eyebrow">Mental Model · Episode 1 Deep Dive</p>
  <h1>Think in <span class="headline-ember">4D+</span>, not flat metrics.</h1>
  <p class="lede">Distributed bugs live in the seams between views. Flat 2D charts track averages over clock time, and 3D diagrams freeze static boxes. Rotating into 4D+ puts topology, causal sequence, test-vs-user cohorts, and verified expectations onto one circuit board you can inspect live.</p>
  <div class="cta-row">
    <a class="btn primary" href="#live-4d-dashboard">Explore Live 4D+ Dashboard</a>
    <a class="btn" href="{{ '/mapper/' | relative_url }}">4D Query &amp; Gear-Ratio Sampling Lab</a>
    <a class="btn" href="{{ '/viewer/?preset=split-lens&filter=open' | relative_url }}">Inspect Open Pairs Live</a>
    <a class="btn" href="{{ '/series/#ep-01-causal-chain-logs-to-pvl' | relative_url }}">Watch Episode 1 Recording</a>
  </div>
</section>

<section id="live-4d-dashboard" aria-labelledby="live-4d-heading">
  <h2 id="live-4d-heading">4D+ Perspective Live Dashboard</h2>
  <p class="section-lead">Rotate live telemetry between a flat <code>1D / 2D HTTP</code> view (where gateway metrics mask dropped work) and the full <code>4D+</code> causal seam topology. Drag to orbit, scrub time steps, or point directly at a running local <code>/panoramic/graph.json</code> endpoint.</p>
  <div id="pvl4dDashboard"></div>
</section>

<script type="module">
  import { mountPanoramic4dDashboard } from "{{ '/assets/js/panoramic-4d.js' | relative_url }}";
  mountPanoramic4dDashboard(document.getElementById("pvl4dDashboard"));
</script>

<section aria-labelledby="dimensions-heading">
  <h2 id="dimensions-heading">From 2D Noise to the 4D+ Navigation Stack</h2>
  <p class="section-lead">Think of a production system like a multi-layer circuit board or a nested XML graph: rotating along different axes exposes bugs that stay invisible on any single flat dashboard.</p>
  <div class="cards cols-2">
    <article class="card">
      <p class="card-tag">1D &amp; 2D · Conventional Telemetry</p>
      <h3>Aggregates &amp; Log Tails</h3>
      <p>Plots request counts, CPU, or error percentages over wall-clock time. Sees explicit HTTP 500 crashes, misses silent request drops where gateway headers flushed HTTP 200 cleanly.</p>
    </article>
    <article class="card">
      <p class="card-tag">3D · Spatial System Topology</p>
      <h3>C4 Containers &amp; Call Graphs</h3>
      <p>Groma architecture maps and Graphify AST graphs locate where code lives, which team owns which queue, and blast radius across modules, frozen at a static commit.</p>
    </article>
    <article class="card">
      <p class="card-tag">4D · Causal Execution Time</p>
      <h3>Sequences, Gates &amp; Grey Wait</h3>
      <p>Links <code>journey_id</code>, <code>run_id</code>, and <code>causal_seq</code> across HTTP, queue, and worker hops while keeping compute <code>duration_ms</code> strictly distinct from queue or approval <code>wait_ms</code>.</p>
    </article>
    <article class="card">
      <p class="card-tag">4D+ · Truth, Cohort &amp; Consequence</p>
      <h3>Multi-Plane Verification Axis</h3>
      <p>Overlays orthogonal axes that flat telemetry mixes together: <strong>Expected vs. Encoded vs. Observed</strong> truth planes, <strong>operational vs. control</strong> cohorts, and <code>1:1</code> open/closed pair state.</p>
    </article>
  </div>
</section>

<section aria-labelledby="crystal-heading">
  <h2 id="crystal-heading">The Three Orthogonal "+" Axes</h2>
  <div class="table-wrap">
    <table>
      <thead>
        <tr>
          <th>Axis</th>
          <th>Values</th>
          <th>What Rotating Along This Axis Exposes</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Truth Account Plane</strong></td>
          <td><code>Expected</code> · <code>Encoded</code> · <code>Observed</code></td>
          <td>Gaps between Z3 business contracts, implemented AST paths on <code>main</code>, and actual production spans.</td>
        </tr>
        <tr>
          <td><strong>Cohort Isolation</strong></td>
          <td><code>operational</code> · <code>control</code></td>
          <td>Prevents synthetic load probes from forging green uptime percentages or leaking test latency into customer SLOs.</td>
        </tr>
        <tr>
          <td><strong>Seam Closure</strong></td>
          <td><code>ingress</code> -> <code>egress</code> · <code>error</code> · <code>interrupt</code></td>
          <td>Turns invisible silent failures into concrete amber obligations (<code>open=1</code>) that cannot quietly expire unnoticed.</td>
        </tr>
      </tbody>
    </table>
  </div>
</section>

<section aria-labelledby="ep1-watch-heading">
  <h2 id="ep1-watch-heading">Episode 1 Video: From Scattered Logs &amp; AOP Seams to a 4D+ Map</h2>
  <p class="section-lead">Recorded directly against live <code>panoramicviewlabs/spec</code> verification tools and interactive portal views.</p>
  <div class="video-stage">
    {% include youtube_embed.html youtube_id="0KNxXyQhVXo" poster="/assets/video/ep-01-poster.png" vtt="/assets/video/ep-01-4d-plus-perspective.vtt" title="Ep 1: From Scattered Logs & AOP Seams to a 4D+ Map" %}
    <p class="meta">Episode 1 (16:9 Web Cut) &middot; <a href="https://youtube.com/shorts/-gMUwjIhuAo" target="_blank" rel="noopener">Watch 9:16 Short on YouTube</a> (<a href="{{ '/assets/video/ep-01-4d-plus-perspective-short.vtt' | relative_url }}">Transcript</a>) &middot; Narration by Mike Hall (synthesized voice).</p>
  </div>
</section>
