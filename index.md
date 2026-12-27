---
layout: default
title: Split-Lens Visibility & Flow Proofs
description: Catch silent workflow failures that green HTTP 200 dashboards miss. Pair every workflow start with its verified finish using OpenTelemetry and Z3 proofs.
---

<section class="hero-split-wrap" aria-label="Introduction">
  <div class="hero-split">
    <div>
      <p class="eyebrow">Split-Lens System Visibility</p>
      <h1>Your dashboard is green. <span class="headline-ember">Four percent of users are stuck.</span></h1>
      <p class="lede">Gateway charts keep showing HTTP 200 while real requests quietly stall in dropped cookies, full queues, and background retries. Panoramic View Labs pairs every workflow start with its verified finish so silent failures glow before support tickets arrive.</p>
      <div class="cta-row">
        <a class="btn primary" href="{{ '/with-vs-without/' | relative_url }}">See the Proof (3 Min)</a>
        <a class="btn" href="{{ '/viewer/?preset=comparison' | relative_url }}">Open Live Evidence</a>
        <a class="btn" href="{{ '/developers/' | relative_url }}">For Developers</a>
      </div>
      <div class="trust-strip">
        <span>OpenTelemetry Native</span>
        <span>Zero Vendor Lock-In</span>
        <span>Z3 Pre-Deploy Proofs</span>
        <span>6 Open Repositories</span>
      </div>
    </div>

    <aside class="split-lens-stage" aria-label="Split-lens comparison preview">
      <div class="split-lens-emblem-row">
        <div class="emblem-badge">
          <div class="emblem-ring-sm">
            <img src="{{ '/assets/images/panoramicviewlabs-avatar.png' | relative_url }}" width="62" height="62" alt="Panoramic View Labs Split-Lens emblem contrasting daylight craft against a magma telemetry spectrogram" />
          </div>
          <div class="emblem-caption">
            <strong>The Split-Lens Standard</strong>
            <span>Human intent aligned 1:1 with live signal truth</span>
          </div>
        </div>
      </div>

      <div class="split-panes">
        <a class="lens-pane lens-daylight" href="{{ '/viewer/?preset=split-lens&filter=all' | relative_url }}" style="display:block; color:inherit; text-decoration:none;">
          <div class="lens-label">Daylight Dashboard</div>
          <div class="lens-metric">HTTP 200 · Green</div>
          <p class="lens-detail">Requests look healthy at the gateway. Stock alerts stay quiet while 4% of sessions disappear upstream.</p>
        </a>
        <a class="lens-pane lens-spectral" href="{{ '/viewer/?preset=split-lens&filter=open' | relative_url }}" style="display:block; color:inherit; text-decoration:none;">
          <div class="lens-label">Spectral Proof</div>
          <div class="lens-metric">open = 1 · Unclosed</div>
          <p class="lens-detail">A 1:1 ingress-egress pair stays amber until the handoff proves completion or surfaces the exact interrupt.</p>
        </a>
      </div>

      <div class="split-foot">
        <span>pair_id: 1:1 causal parity</span>
        <a href="{{ '/viewer/?preset=split-lens&filter=open' | relative_url }}">Inspect silent drop in Split-Lens →</a>
      </div>
    </aside>
  </div>
</section>

<section aria-labelledby="video-proof-heading">
  <h2 id="video-proof-heading">Why HTTP 200 Can Still Mean Users Are Stuck (Live Demo)</h2>
  <p class="section-lead">Walk through a concrete failure mode where dashboards stay green: browser cookies grow past 4 KB, proxy middleware discards the session before error handlers run, and metrics report 0% 5xx errors while ~4% of users vanish mid-checkout. Watch 1:1 start-to-finish pairing catch that hole in PostgreSQL while keeping synthetic test traffic separate.</p>
  <div class="video-stage">
    <figure class="demo-video">
      <video controls preload="metadata" playsinline poster="{{ '/assets/video/pvl-concepts-demo-poster.png' | relative_url }}">
        <source src="{{ '/assets/video/pvl-concepts-demo.mp4' | relative_url }}" type="video/mp4">
      <track kind="captions" src="{{ '/assets/video/pvl-concepts-demo.vtt' | relative_url }}" srclang="en" label="English captions" default>
        Your browser does not support HTML5 video. <a href="{{ '/assets/video/pvl-concepts-demo.mp4' | relative_url }}">Download the demo video (MP4)</a>.
      </video>
      <figcaption class="meta">Recorded against live stack telemetry. Covers Split-Lens comparison, Z3 proofs, OpenTelemetry collector projection, and <a href="{{ '/series/' | relative_url }}">Season 1 runnable episodes</a>.</figcaption>
    </figure>
  </div>
</section>

<section aria-labelledby="outcomes-heading">
  <h2 id="outcomes-heading">Built for Calm Debugging at 2 AM</h2>
  <p class="section-lead">Simple workflow accountability first, built on standard OpenTelemetry plumbing you already run.</p>
  <div class="cards">
    <article class="card">
      <p class="card-tag">Reliability</p>
      <h3>Catch Silent Failures Early</h3>
      <p>Every workflow start opens a trackable seam that closes only on verified egress or explicit failure. Hanging jobs glow before customer tickets pile up.</p>
    </article>
    <article class="card">
      <p class="card-tag">AI Economics</p>
      <h3>Cut Frontier AI Triage Spend</h3>
      <p>Local telemetry triage compresses noisy operational traces into compact evidence briefs using SQL views and local models before reasoning APIs ever run.</p>
    </article>
    <article class="card">
      <p class="card-tag">Zero Lock-In</p>
      <h3>Keep Your Existing Stack</h3>
      <p>Adopt zero-code collector rules today across Go, TypeScript, Ruby, Python, and PostgreSQL, backed by pre-deploy Z3 state proofs.</p>
    </article>
  </div>
</section>

<section aria-labelledby="choose-lens-heading">
  <h2 id="choose-lens-heading">Choose Your Starting Lens</h2>
  <div class="cards">
    <article class="card">
      <p class="card-tag">For Learners &amp; Operators</p>
      <h3><a href="{{ '/learn/' | relative_url }}">Follow the 4-Step Learner Track</a></h3>
      <p>Start with the 3-minute silent-drop proof, run the container-free lab locally, and work through the <a href="{{ '/livestream/' | relative_url }}">90-minute livestream script</a>.</p>
    </article>
    <article class="card">
      <p class="card-tag">For Technical Leads</p>
      <h3><a href="{{ '/thesis/' | relative_url }}">Read the Thesis (Why Now)</a></h3>
      <p>How Zero-SDK collector rules, local DuckDB triage (&lt;2 KB incident briefs), and Z3 invariants cut runaway telemetry waste.</p>
    </article>
    <article class="card">
      <p class="card-tag">For Engineers &amp; Agents</p>
      <h3><a href="{{ '/developers/' | relative_url }}">Install Pavel &amp; Polyglot Contracts</a></h3>
      <p>Add our agent skills via <code>npx skills add panoramicviewlabs/spec</code> or inspect the 6 open repositories and Draft 2020-12 schemas.</p>
    </article>
    <article class="card">
      <p class="card-tag">52-Card Practitioner Deck</p>
      <h3><a href="{{ '/cards/' | relative_url }}">Laws of Software Engineering in a Flash</a></h3>
      <p>Flip through 52 Agile-in-a-Flash style index cards (Conway, Goodhart, Nyquist, Little's Law, POSIWID), export Anki TSV, or download the duplex 3x5 printable PDF.</p>
    </article>
  </div>
</section>

<section aria-labelledby="three-truths-heading">
  <h2 id="three-truths-heading">Three Questions Every Outage Forces You to Ask</h2>
  <p class="section-lead">Silent failures hide in the gaps between what teams promised, what the code actually does, and what real customers hit in production.</p>
  <div class="table-wrap">
    <table>
      <thead>
        <tr>
          <th>Lens</th>
          <th>Plain-English Question</th>
          <th>Proof Artifact</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>1. Expected</strong></td>
          <td>What did we promise users and partners would happen?</td>
          <td>State machines, Z3 safety rules, and <a href="{{ '/system-as-machine/' | relative_url }}">System-as-Machine</a> specs</td>
        </tr>
        <tr>
          <td><strong>2. Encoded</strong></td>
          <td>Which paths can the running codebase actually take?</td>
          <td>Static graph inspection via <a href="{{ '/sensemaking/' | relative_url }}">Agent Sensemaking</a></td>
        </tr>
        <tr>
          <td><strong>3. Observed</strong></td>
          <td>Did every customer request finish cleanly in production?</td>
          <td>OpenTelemetry spans and PostgreSQL <a href="{{ '/experiments/' | relative_url }}">pair views</a></td>
        </tr>
      </tbody>
    </table>
  </div>
</section>

<section aria-labelledby="roadmap-heading">
  <h2 id="roadmap-heading">Execution Roadmap (DAG)</h2>
  <p class="section-lead">Every milestone builds sequentially from shared schemas and language bindings toward live OTel proofs and ecosystem automation.</p>
  <div class="diagram">
    <img src="{{ '/assets/diagrams/roadmap-dag.svg' | relative_url }}" alt="Panoramic View Labs Waves 1 through 8 dependency DAG diagram" />
  </div>
  <details>
    <summary>Explore open repositories and technical specifications directly</summary>
    <ul>
      <li><a href="{{ '/developers/' | relative_url }}">For Developers Hub</a> (6 repositories, specs, local <code>make proof-lab</code> quickstart)</li>
      <li><a href="{{ '/cookbook/' | relative_url }}">Zero-SDK Cookbook</a> (OTel Collector OTTL + tail sampling)</li>
      <li><a href="{{ '/concepts/#concept-parity' | relative_url }}">Concept Parity &amp; 6 Clusters</a> (how <code>traceparent</code>, <code>trace</code>, and <code>span</code> map to PVL)</li>
      <li><a href="{{ '/gates-and-waits/' | relative_url }}">Gates &amp; Waits</a> and <a href="{{ '/semconv/' | relative_url }}">Semantic Conventions</a></li>
    </ul>
  </details>
</section>
