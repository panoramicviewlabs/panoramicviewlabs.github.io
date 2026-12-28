---
layout: default
title: "Learner Guide: Catch Silent Drops Fast"
description: "Follow a 4-step path from spotting your first silent HTTP-200 drop in the browser to running Zero-SDK OpenTelemetry recipes and the 90-minute lab."
image: /assets/images/og-learn.png
---

<section class="hero">
  <p class="eyebrow">For Learners · Zero-to-Proof Path</p>
  <h1>Learn observability by catching one real drop first.</h1>
  <p class="lede">You do not need Kubernetes, vendor trials, or heavy agents to get started. Inspect a real silent failure right in your browser, prove it locally in two commands, and pick up extra depth at your own pace.</p>
  <div class="cta-row">
    <a class="btn primary" href="{{ '/with-vs-without/' | relative_url }}">Step 1: See the Silent Drop</a>
    <a class="btn" href="{{ '/syllabus/' | relative_url }}">8-Module Keyed Syllabus &amp; Graph</a>
    <a class="btn" href="{{ '/cards/' | relative_url }}">Engineering Concepts in a Flash ({{ site.data.laws_deck.cards.size }} Cards)</a>
    <a class="btn" href="{{ '/livestream/' | relative_url }}">90-Min Masterclass Script</a>
    <a class="btn" href="{{ '/viewer/?preset=comparison' | relative_url }}">Live Evidence Viewer</a>
  </div>
</section>

<section aria-labelledby="rungs-heading">
  <h2 id="rungs-heading">The 4-Rung Learning Track</h2>
  <p class="section-lead">Follow these steps in order. Each rung answers one concrete engineering question in under 15 minutes.</p>
  <div class="cards cols-2">
    <article class="card">
      <p class="card-tag">Rung 1 · 3 Minutes</p>
      <h3>1. See Why Green Metrics Lie</h3>
      <p>Walk through <a href="{{ '/with-vs-without/' | relative_url }}">With vs. Without</a> and load the <a href="{{ '/viewer/?preset=comparison' | relative_url }}">Live Evidence Viewer</a> to compare HTTP 200 gateway logs against an open <code>boundary_pair_id</code>.</p>
    </article>
    <article class="card">
      <p class="card-tag">Rung 2 · 5 Minutes</p>
      <h3>2. Run the Container-Free Lab</h3>
      <p>Clone <code>panoramicviewlabs/spec</code> and run <code>make proof-lab</code> to emit real events, isolate <code>control</code> probes, project vanilla OTLP spans, and verify Z3 math locally.</p>
    </article>
    <article class="card">
      <p class="card-tag">Rung 3 · 15 Minutes</p>
      <h3>3. Add Zero-SDK Visibility</h3>
      <p>Use two standard OpenTelemetry Collector configs in the <a href="{{ '/cookbook/' | relative_url }}">Zero-SDK Cookbook</a> to keep 100% of open errors and silent drops without modifying app code.</p>
    </article>
    <article class="card">
      <p class="card-tag">Rung 4 · Ongoing</p>
      <h3>4. Map Reality With Your Agent</h3>
      <p>Run <code>npx skills add panoramicviewlabs/spec</code> so <a href="{{ '/sensemaking/' | relative_url }}">Pavel</a> inspects code graphs alongside live telemetry to pinpoint missing handoff seams.</p>
    </article>
  </div>
</section>

<section aria-labelledby="principles-heading">
  <h2 id="principles-heading">Four Habits That Transfer Anywhere</h2>
  <p class="section-lead">Even if you never import a single Panoramic View package, these mental habits stay valuable across every stack and employer.</p>
  <div class="table-wrap">
    <table>
      <thead>
        <tr>
          <th>Habit</th>
          <th>Why Learners Remember It</th>
          <th>Deep Dive</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Pair Ingress With Egress 1:1</strong></td>
          <td>An error log only catches crashes. A missing completion pair catches silent drops, queue stalls, and swallowed retries.</td>
          <td><a href="{{ '/gates-and-waits/' | relative_url }}">Gates &amp; Waits</a></td>
        </tr>
        <tr>
          <td><strong>Quarantine Control Cohorts</strong></td>
          <td>Synthetic probes and smoke tests corrupt real user latency percentiles and mask outages. Separate <code>operational</code> from <code>control</code> at birth.</td>
          <td><a href="{{ '/experiments/' | relative_url }}">Experiments &amp; Data</a></td>
        </tr>
        <tr>
          <td><strong>Insist on Honest <code>NO DATA</code></strong></td>
          <td>When zero operational runs exist in a time window, return <code>NO DATA</code> rather than forging healthy green badges from thin samples.</td>
          <td><a href="{{ '/semconv/' | relative_url }}">Semantic Conventions</a></td>
        </tr>
        <tr>
          <td><strong>Keep Three Truths Joined</strong></td>
          <td>Reconcile Expected design specs, Encoded code paths, and Observed runtime spans through immutable identifiers.</td>
          <td><a href="{{ '/system-as-machine/' | relative_url }}">System-as-Machine</a></td>
        </tr>
      </tbody>
    </table>
  </div>
</section>

<section aria-labelledby="masterclass-callout">
  <h2 id="masterclass-callout">Go Deeper: 90-Minute Livestream &amp; Rewatch Lab</h2>
  <p class="section-lead">Replay every concept in depth alongside runnable commands covering semantic conventions, OTel Collector OTTL, Z3 pre-deploy proofs, DuckDB local-AI token compression, and Pavel agent skills.</p>
  <pre><code>git clone https://github.com/panoramicviewlabs/spec.git &amp;&amp; cd spec
bash examples/livestream-rewatch/run.sh --list
make livestream</code></pre>
  <div class="cta-row">
    <a class="btn primary" href="{{ '/livestream/' | relative_url }}">Open Full 10-Act Masterclass Script</a>
    <a class="btn" href="{{ '/syllabus/' | relative_url }}">Follow the 8-Module Keyed Syllabus</a>
    <a class="btn" href="{{ '/series/' | relative_url }}">Browse Season 1 &amp; 2 Episodes</a>
    <a class="btn" href="{{ '/lineage/' | relative_url }}">Explore AOP, Seams &amp; Reading Map</a>
  </div>
</section>
