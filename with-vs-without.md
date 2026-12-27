---
layout: default
title: With vs. Without Panoramic View
description: See side by side what standard OpenTelemetry catches alone versus how 1:1 boundary pairs, cohort isolation, and Z3 proofs expose silent HTTP-200 drops.
---

{% include view_nav.html %}

<section class="hero">
  <p class="eyebrow">Concept Clarification · Side-by-Side Comparison</p>
  <h1>With vs. Without Panoramic View</h1>
  <p class="lede">
    Standard OpenTelemetry answers: <em>"What happened inside spans that stayed connected?"</em>
    Panoramic View closes the remaining gap across <strong>what stakeholders expect</strong>, <strong>what code allows</strong>, and <strong>what runtime proves</strong> when requests drop silently, synthetic checks mix with customer SLOs, or handoffs span background queues.
  </p>
  <div class="cta-row">
    <a class="btn primary" href="{{ '/viewer/?preset=split-lens&filter=open' | relative_url }}">Inspect Silent Drop in Split-Lens Viewer</a>
    <a class="btn" href="{{ '/viewer/?preset=split-lens&cohort=control' | relative_url }}">Inspect Chaos Probe (Control Cohort)</a>
  </div>
</section>

<section class="video-stage" aria-labelledby="ep2-video-heading">
  <h2 id="ep2-video-heading" style="margin-top:0;">Episode 2 Recording: Catching Silent HTTP 200 Drops</h2>
  {% include youtube_embed.html youtube_id="iOYhciCR6uk" poster="/assets/video/ep-02-poster.png" vtt="/assets/video/ep-02-silent-drop-16x9.vtt" title="Ep 2: With vs. Without Panoramic View" %}
  <p class="meta">Episode 2 (16:9 Web Cut) &middot; <a href="https://youtube.com/shorts/gq26xs1XHf8" target="_blank" rel="noopener">Watch 9:16 Short on YouTube</a> (<a href="{{ '/assets/video/ep-02-silent-drop-short.vtt' | relative_url }}">Transcript</a>) &middot; Narration by Mike Hall (synthesized voice).</p>
</section>

<figure class="diagram">
  <img src="{{ '/assets/diagrams/with-vs-without.svg' | relative_url }}" alt="Comparison between disconnected standard spans and monitoring alone versus paired Panoramic View boundary seams, cohort isolation, and Z3 proof gates" />
  <figcaption>Comparing monitoring and fragmented spans alone (top) against paired boundary markers, isolated calibration cohorts, and Z3/gate receipts (bottom).</figcaption>
</figure>

<h2>1. The Silent Middle Drop (HTTP 200 vs. Open Seam)</h2>

<div class="cards" style="grid-template-columns: repeat(auto-fit, minmax(min(340px, 100%), 1fr));">
  <div class="card">
    <h3>Without Panoramic View</h3>
    <p>A multi-step checkout wizard fills client cookies past the 4 KB limit. Middleware discards the session before application error handlers execute and returns a clean upstream status.</p>
    <ul>
      <li>Metrics show <code>0% 5xx errors</code>; trace stops at the proxy edge.</li>
      <li>Teams escalate across Slack trying to guess whether users hesitated or servers failed.</li>
    </ul>
  </div>
  <div class="card">
    <h3>With Panoramic View (<code>panoramic.boundary.*</code>)</h3>
    <p>Every outer step emits a paired <code>pair_id</code> at <code>ingress</code> and expects explicit closure at <code>egress</code>, <code>gate</code>, or <code>error</code>.</p>
<pre><code>SELECT boundary_pair_id, is_closed
FROM panoramic.v_boundary_pairs
WHERE workflow_id = 'checkout.application';
-- pair-case-drop  | false  &lt;-- silent drop caught!
-- pair-case-fixed | true</code></pre>
  </div>
</div>

<h2>2. Calibration Poisoning (Mixed Latency vs. Isolated Cohorts)</h2>

<div class="cards" style="grid-template-columns: repeat(auto-fit, minmax(min(340px, 100%), 1fr));">
  <div class="card">
    <h3>Without Panoramic View</h3>
    <p>Synthetic canary traffic and chaos drills push spans with the same <code>service.name</code>. Fault injections spike dashboard <code>p95</code> from ~30 ms to 340 ms and trigger false-alarm pages, or hide an empty production window behind green synthetic checks.</p>
  </div>
  <div class="card">
    <h3>With Panoramic View (<code>panoramic.cohort</code>)</h3>
    <p>Drills carry <code>cohort = "control"</code> and <code>fixture_key</code>. SQL views and <code>@panoramicviewlabs/core/ui</code> strictly separate synthetic stress from user baselines.</p>
<pre><code>SELECT cohort, checkpoint_id, p50_duration_ms
FROM panoramic.v_cohort_calibration;
-- operational | application.signed | 15.2 ms
-- control     | session.cookie_limit | 340.0 ms</code></pre>
  </div>
</div>

<h2>3. Unchecked Rewrites vs. Proof &amp; Gate Receipts</h2>

<div class="cards" style="grid-template-columns: repeat(auto-fit, minmax(min(340px, 100%), 1fr));">
  <div class="card">
    <h3>Without Panoramic View</h3>
    <p>Diagram wikis rot within weeks. Refactorings or AI-assisted edits silently drop state transitions while CI only checks mocked unit behavior, burying queue/review delays.</p>
  </div>
  <div class="card">
    <h3>With Panoramic View (<code>Z3</code> + <code>panoramic.gate.v1</code>)</h3>
    <p><code>panoramic verify z3</code> refutes unclosed middle transitions (<code>unsat</code>) before code merges, and <code>panoramic.v_gates_and_waits</code> separates active fix time (<code>350 ms</code>) from grey human wait time (<code>42 s</code>).</p>
  </div>
</div>

<h2>Try the Dataset Live or Run Locally</h2>

<ul>
  <li><strong>In Browser:</strong> Open <a href="{{ '/viewer/?preset=comparison&cohort=operational' | relative_url }}"><code>/viewer/?preset=comparison</code></a> to compare the open <code>run-case-silent-drop</code> pair against healed <code>run-case-healed</code>, then switch the dropdown to <code>control</code> to see <code>COOKIE_4KB_OVERFLOW</code> cleanly isolated.</li>
  <li><strong>Locally with Stock OTel + PostgreSQL:</strong> Run <code>make proof-lab</code> inside <a href="https://github.com/panoramicviewlabs/spec/tree/main/examples/proof-lab"><code>spec/examples/proof-lab/</code></a> to reproduce all four verification stages bare-metal.</li>
</ul>
