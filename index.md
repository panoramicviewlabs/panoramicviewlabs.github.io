---
layout: default
title: Split-Lens Visibility & Flow Proofs
description: Catch silent workflow failures that green HTTP 200 dashboards miss. Pair every workflow start with its verified finish using OpenTelemetry and Z3 proofs.
---

<section class="hero-split-wrap" aria-label="Introduction">
  <div class="hero-split">
    <div>
      <p class="eyebrow">Split-Lens System Visibility</p>
      <h1>Your dashboard is green. <span class="headline-ember">Users are still getting stuck.</span></h1>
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
          <p class="lens-detail">Requests look healthy at the gateway. Stock alerts stay quiet while real sessions vanish upstream.</p>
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
  <p class="section-lead">Walk through a real failure pattern where dashboards stay green: browser cookies grow past 4 KB, proxy middleware drops the session before app error handlers run, and metrics show 0% 5xx errors while users vanish mid-checkout. Watch 1:1 start-to-finish pairing catch those unfinished flows in PostgreSQL while keeping synthetic test traffic separate.</p>
  <div class="video-stage">
    {% include youtube_embed.html youtube_id="8f9sP3Lqa3E" poster="/assets/video/pvl-concepts-demo-poster.png" vtt="/assets/video/pvl-concepts-demo.vtt" title="Panoramic View Labs: Catching Silent HTTP 200 Drops (Live Stack Demo)" %}
    <p class="meta">Recorded against live stack telemetry. Covers Split-Lens comparison, Z3 proofs, OpenTelemetry collector projection, and <a href="{{ '/series/' | relative_url }}">Season 1 runnable episodes</a>.</p>
  </div>
</section>

<section aria-labelledby="concrete-proof-heading">
  <h2 id="concrete-proof-heading">30-Second Technical Proof &amp; Collector Bounds</h2>
  <p class="section-lead">No proprietary agent required: standard OpenTelemetry boundary attributes query cleanly in SQL at runtime, while Z3 refutes missing state transitions in your workflow spec before deploy.</p>
  <div class="cards cols-2">
    <article class="card">
      <p class="card-tag">Runtime SQL Check &middot; Observed Drops</p>
      <h3>Catching What HTTP 200 Missed</h3>
<pre><code>SELECT boundary_pair_id, is_closed, error_type
FROM panoramic.v_boundary_pairs
WHERE cohort = 'operational' AND NOT is_closed;</code></pre>
      <p>Run the container-free lab locally in two commands (labelled clearly as synthetic fixture data alongside our real replay traces from Phalanx Duel and Chicago Code Camp):</p>
<pre><code>git clone https://github.com/panoramicviewlabs/spec.git
cd spec &amp;&amp; make proof-lab</code></pre>
    </article>
    <article class="card">
      <p class="card-tag">Failure Modes &amp; Outage Memory Bounds</p>
      <h3>What Happens Under a 50k req/s Outage?</h3>
      <ul>
        <li><strong>Bounded Tail Retention:</strong> Open boundary windows expire strictly at <code>deadline_ttl</code> into <code>TimeoutInterrupt</code> via dead-man sweeps so Collector RAM never grows unbounded during downstream brownouts.</li>
        <li><strong>Cardinality Guardrails:</strong> High-cardinality IDs (<code>pair_id</code>, <code>journey_id</code>) live on trace/event rows in SQL, never as Prometheus metric labels.</li>
        <li><strong>Honest Silence (<code>NoData</code>):</strong> Zero operational samples stay explicitly <code>NoData</code> instead of fake <code>0%</code> fault green cards, and <code>Z3</code> validates state specs offline rather than wrapping runtime error counts.</li>
      </ul>
    </article>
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
      <p class="card-tag">94-Card Practitioner Deck</p>
      <h3><a href="{{ '/cards/' | relative_url }}">Engineering Concepts in a Flash</a></h3>
      <p>Flip through 94 Agile-in-a-Flash style index cards, including a new AI vocabulary set (ontology, OWL, tokens, embeddings, grounding, and more), export Anki TSV, or download the duplex 3.5 × 2.5 inch printable PDF.</p>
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

<section aria-labelledby="builder-stand-heading">
  <h2 id="builder-stand-heading">Built by Mike Hall (<code>just3ws</code>) &middot; Why This Exists</h2>
  <p class="section-lead">I built Panoramic View Labs because silent workflow failures do not care how green your gateway dashboard looks. Writing dispatch SQL in a truck shop, working as an expediter at Red Lobster in Orland Park, IL in the 90s, debugging cross-ocean <code>.NET</code> and Rails rollouts, and co-founding Software Craftsmanship McHenry County went into one practical rule: speed without legible boundaries breeds silent drops.</p>
  <div class="cards cols-2">
    <article class="card">
      <p class="card-tag">The Craftsman Stance</p>
      <h3>Human judgment stays in the driver's seat</h3>
      <p>Every tool here, from zero-SDK collector rules to Z3 proofs and the 74-card <a href="{{ '/cards/' | relative_url }}">Engineering Concepts in a Flash</a> deck, follows one rule: make what the system actually does visible enough for one working engineer to verify without trusting black-box hype. Read the origin trail in <a href="{{ '/lineage/' | relative_url }}">Lineage</a> or <a href="https://www.just3ws.com/2026/09/02/the-long-way-back-to-here.html" target="_blank" rel="noopener">The Long Way Back to Here</a>.</p>
    </article>
    <article class="card">
      <p class="card-tag">Open Invitation</p>
      <h3>Bring your own stubborn boundary</h3>
      <p>Pick a card from <a href="{{ '/cards/' | relative_url }}">/cards/</a>, put it next to a production failure or stubborn handoff on your team, and compare notes. Reach me at <a href="mailto:mike@just3ws.com">mike@just3ws.com</a> or pull up a chair during a live <a href="https://www.youtube.com/@just3ws" target="_blank" rel="noopener">Studio Workbench</a> session.</p>
    </article>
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
