---
layout: default
title: "Lineage & Further Reading: AOP, Seams & Observability"
description: "Index of articles and working labs connecting Aspect-Oriented Programming, characterization testing, System Cartography, Strangler Fig seams, and OpenTelemetry."
image: /assets/images/og-learn.png
---

<section class="hero">
  <p class="eyebrow">Lineage · Field Articles &amp; Foundations</p>
  <h1>Where These Ideas Came From, and How to Read Deeper</h1>
  <p class="lede">
    Panoramic View Labs compresses lessons that took years to form across production <code>.NET</code> and Rails monoliths, Aspect-Oriented Programming (AOP), Michael Feathers' characterization seams, OpenTelemetry Working Groups, and deterministic game replay. Use this map to jump directly to the field essays on <a href="https://www.just3ws.com/panoramic-view/" target="_blank" rel="noopener">just3ws.com</a> and match each idea to a live demo here.
  </p>
  <div class="cta-row">
    <a class="btn primary" href="{{ '/concepts/' | relative_url }}">Concepts &amp; Definitions Matrix</a>
    <a class="btn" href="{{ '/learn/' | relative_url }}">Start the 4-Step Learner Path</a>
    <a class="btn" href="{{ '/phalanx/' | relative_url }}">Open Phalanx Layer Telemetry</a>
    <a class="btn" href="{{ '/with-vs-without/' | relative_url }}">See the Silent Drop Proof</a>
  </div>
</section>

<section aria-labelledby="craft-origin">
  <h2 id="craft-origin">0. Before OpenTelemetry: Shop Floor, Expo Window &amp; First Snapshots</h2>
  <p class="section-lead">Panoramic View started on working floors where stalled work shows up immediately in real life.</p>
  <div class="cards cols-2">
    <article class="card">
      <p class="card-tag">1990s Shop Floor &amp; Pass Window</p>
      <h3>Approach 97 Dispatch &amp; the Orland Park Expo Rail</h3>
      <p>Between truck tire work, an Approach 97 SQL tracker turned freight distance, fuel taxes, and state rules into legible dispatch decisions. Working as an expediter at Red Lobster in Orland Park, IL in the 90s taught the same lesson under heat lamps: four finished plates still fail the table if one dropped side order disappears between prep and the pass.</p>
    </article>
    <article class="card">
      <p class="card-tag">2009 Snapshots, Libertyville &amp; SCMC</p>
      <h3>Point-in-Time State, Ruby Fridays &amp; Humane Handoffs</h3>
      <p>Building <a href="https://www.just3ws.com/2009/12/02/the-poor-developer-s-object-datastore-iteration-000.html" target="_blank" rel="noopener">The Poor Developer's Object DataStore</a>, debugging remote Victoria Police rollouts by webcam, gathering at Libertyville Ruby Fridays while <em>melodysheep</em> played Carl Sagan's <em>A Glorious Dawn</em>, and later learning from SCMC burnout all converged on one rule: build visible handoffs before overload becomes an emergency. Read the full origin essay in <a href="https://www.just3ws.com/2026/09/02/the-long-way-back-to-here.html" target="_blank" rel="noopener">The Long Way Back to Here</a>.</p>
    </article>
  </div>
</section>

<section aria-labelledby="concept-crosswalk">
  <h2 id="concept-crosswalk">Practical Usefulness: Concept-to-Evidence Crosswalk</h2>
  <p class="section-lead">Each architectural practice solves one concrete blind spot in modern distributed and AI-assisted systems.</p>
  <div class="table-wrap">
    <table>
      <thead>
        <tr>
          <th>Practice / Concept</th>
          <th>Real Problem It Solves</th>
          <th>Field Essay (just3ws.com)</th>
          <th>Live Tool / Lab (PVL)</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Characterization Testing</strong></td>
          <td>Pin what legacy code or multi-layer actors actually do before editing or refactoring</td>
          <td><a href="https://www.just3ws.com/2026/12/23/characterization-testing-from-boundary-telemetry-and-aop-seams.html" target="_blank" rel="noopener">Characterization Testing From Boundary Telemetry and AOP Seams</a></td>
          <td><a href="{{ '/phalanx/' | relative_url }}">Phalanx Layer Telemetry &amp; Replay Fold</a></td>
        </tr>
        <tr>
          <td><strong>Aspect-Oriented Seams (AOP)</strong></td>
          <td>Observe entry, exit, duration, and errors at declared boundaries without cluttering domain code</td>
          <td><a href="https://www.just3ws.com/ai/2026/08/20/from-postsharp-to-modern-observability-what-aop-taught-us/" target="_blank" rel="noopener">From PostSharp to Modern Observability</a></td>
          <td><a href="{{ '/cookbook/' | relative_url }}">Zero-SDK Collector Cookbook</a></td>
        </tr>
        <tr>
          <td><strong>Strangler Fig Seams</strong></td>
          <td>Replace legacy capabilities safely behind verified dark-launch seams instead of cutting arbitrary folders</td>
          <td><a href="https://www.just3ws.com/ai/2026/08/20/system-cartography-part-4-finding-the-seam-and-the-strangler-fig/" target="_blank" rel="noopener">System Cartography Part 4: Strangler Fig</a></td>
          <td><a href="{{ '/with-vs-without/' | relative_url }}">Split-Lens Boundary Comparison</a></td>
        </tr>
        <tr>
          <td><strong>Event-Sourced Layer Telemetry</strong></td>
          <td>Reconstruct domain state and pre-commit bot decisions strictly from signals across L1–L4</td>
          <td><a href="https://www.just3ws.com/2026/12/23/deriving-a-game-board-and-bot-decisions-from-layer-telemetry.html" target="_blank" rel="noopener">Deriving a Game Board From Layer Telemetry</a></td>
          <td><a href="{{ '/phalanx/' | relative_url }}">Live 2x4 Derived Board</a></td>
        </tr>
        <tr>
          <td><strong>Narrative &amp; Posiwid Tension</strong></td>
          <td>Check whether what code reliably does today actually keeps the business promise</td>
          <td><a href="https://www.just3ws.com/2026/11/27/integrating-panoramic-view-with-ai-prompts-specs-context-and-proofs.html" target="_blank" rel="noopener">AI, Prompts, Specs, Context &amp; Proofs</a></td>
          <td><a href="{{ '/sensemaking/' | relative_url }}">Agent Sensemaking (Pavel)</a></td>
        </tr>
      </tbody>
    </table>
  </div>
</section>

<section aria-labelledby="aop-lineage">
  <h2 id="aop-lineage">1. Aspect-Oriented Programming, Runtime Logs &amp; Join Points (2009–2026)</h2>
  <p class="section-lead">Join points in compile-time AOP and <code>.NET</code> HTTP response filters became an early vocabulary for distributed spans and paired boundaries.</p>
  <div class="cards cols-2">
    <article class="card">
      <p class="card-tag">Primary Causal Chain</p>
      <h3><a href="https://www.just3ws.com/2026/12/22/from-runtime-logs-and-aop-to-panoramic-view-labs.html" target="_blank" rel="noopener">From Runtime Logs and 2009 AOP to OpenTelemetry and Panoramic View Labs</a></h3>
      <p>Traces the full multi-year arc from early installer/NStun logs and Post# aspects (2007-2010) through Rails <code>Module#prepend</code>, Geekfest@OMF, and the OTel Working Group to the bare-metal 4-stage Proof Lab.</p>
    </article>
    <article class="card">
      <p class="card-tag">Early Primary Sources (2009–2010)</p>
      <h3>Post# Multicast Weaving &amp; HttpModule Streams</h3>
      <ul>
        <li><a href="https://www.just3ws.com/2009/12/27/clean-aop-using-post-multicast-syntax.html" target="_blank" rel="noopener">Clean AOP using Post# Multicast Syntax (2009)</a></li>
        <li><a href="https://www.just3ws.com/2010/01/15/playing-with-httpmodules-httpresponse-filters-and-streams-in-net.html" target="_blank" rel="noopener">Playing with HttpModules, HttpResponse.Filters and Streams in .NET (2010)</a></li>
      </ul>
    </article>
    <article class="card">
      <p class="card-tag">AOP Synthesis Series</p>
      <h3>Concepts, Tradeoffs &amp; Bridges</h3>
      <ul>
        <li><a href="https://www.just3ws.com/ai/2026/09/02/what-aspect-oriented-programming-is/" target="_blank" rel="noopener">What Aspect-Oriented Programming Is</a></li>
        <li><a href="https://www.just3ws.com/ai/2026/09/02/aop-uses-misuses-and-boundaries/" target="_blank" rel="noopener">AOP's Uses, Misuses, and Boundaries</a></li>
        <li><a href="https://www.just3ws.com/ai/2026/09/02/ruby-block-aop-shaped-boundary/" target="_blank" rel="noopener">A Simple Ruby Block as an AOP-Shaped Boundary</a></li>
        <li><a href="https://www.just3ws.com/ai/2026/09/01/aop-opentelemetry-strangler-fig/" target="_blank" rel="noopener">AOP as the Bridge Between OpenTelemetry and the Strangler Fig</a></li>
      </ul>
    </article>
    <article class="card">
      <p class="card-tag">Architecture Manual</p>
      <h3><a href="https://www.just3ws.com/panoramic-view/system-as-machine/" target="_blank" rel="noopener">System as a Complicated Machine</a></h3>
      <p>Connects nested S-expression spans, AOP boundaries, characterization tests, Conway's Law, and formal verification across media-pipeline and Phalanx Duel.</p>
    </article>
  </div>
</section>

<section aria-labelledby="cartography-char">
  <h2 id="cartography-char">2. Characterization Testing, System Cartography &amp; Strangler Seams</h2>
  <p class="section-lead">How to map decade-old monoliths, calculate entanglement before extracting code, and pin behavior before cutting a seam.</p>
  <div class="cards cols-2">
    <article class="card">
      <p class="card-tag">Characterization Deep Dive</p>
      <h3><a href="https://www.just3ws.com/2026/12/23/characterization-testing-from-boundary-telemetry-and-aop-seams.html" target="_blank" rel="noopener">Characterization Testing From Boundary Telemetry and AOP Seams</a></h3>
      <p>Combines Michael Feathers' legacy seams with <code>withRouteAspect</code> Fastify boundaries, SHA-256 replay logs, 682-event board folding, shadow routing, and <code>cohort=control</code> isolation.</p>
    </article>
    <article class="card">
      <p class="card-tag">6-Part Series</p>
      <h3>System Cartography (Browser to Backend to Team Topology)</h3>
      <ul>
        <li><a href="https://www.just3ws.com/ai/2026/08/20/system-cartography-part-1-the-executive-legibility-gap/" target="_blank" rel="noopener">Part 1: The Executive Legibility Gap</a> &amp; <a href="https://www.just3ws.com/ai/2026/08/20/system-cartography-part-2-browser-to-backend-inventory/" target="_blank" rel="noopener">Part 2: Browser-to-Backend Inventory</a></li>
        <li><a href="https://www.just3ws.com/ai/2026/08/20/system-cartography-part-3-aop-as-a-diagnostic-lens/" target="_blank" rel="noopener">Part 3: AOP as a Diagnostic Lens</a> &amp; <a href="https://www.just3ws.com/ai/2026/08/20/system-cartography-part-4-finding-the-seam-and-the-strangler-fig/" target="_blank" rel="noopener">Part 4: Finding the Seam (Strangler Fig)</a></li>
        <li><a href="https://www.just3ws.com/ai/2026/08/20/system-cartography-part-5-the-4-dimensional-topology-map/" target="_blank" rel="noopener">Part 5: The 4-Dimensional Topology Map</a> &amp; <a href="https://www.just3ws.com/ai/2026/08/20/system-cartography-part-6-staffing-the-topology/" target="_blank" rel="noopener">Part 6: Staffing &amp; Conway's Law</a></li>
        <li><a href="https://www.just3ws.com/ai/2026/08/29/system-cartography-how-to-map-a-ten-year-old-monolith/" target="_blank" rel="noopener">How to Map a 10-Year Monolith Without Losing Your Mind</a></li>
      </ul>
    </article>
  </div>
</section>

<section aria-labelledby="otel-community">
  <h2 id="otel-community">3. Observability Rollouts, Phalanx Replay &amp; Shared Learning</h2>
  <p class="section-lead">Production incidents, W3C <code>traceparent</code> discipline across legacy gateways, and peer learning rooms that made instrumentation stick.</p>
  <div class="cards cols-2">
    <article class="card">
      <p class="card-tag">Production Field Lessons</p>
      <h3>Observability Beyond Vendor Agents</h3>
      <ul>
        <li><a href="https://www.just3ws.com/2026/08/30/hunting-the-4-percent-defect-rails-cookie-overflow.html" target="_blank" rel="noopener">Restoring a Hidden 4% of Customer Applications</a> (HTTP 200 middleware drop)</li>
        <li><a href="https://www.just3ws.com/ai/2026/08/30/rolling-out-opentelemetry-in-the-real-world/" target="_blank" rel="noopener">Rolling Out OpenTelemetry in the Real World: Rails to Mainframe</a> (4 circulation pillars: W3C propagation, edge scrubbing, high-cardinality spans, Geekfest handoff)</li>
        <li><a href="https://www.just3ws.com/2026/12/23/deriving-a-game-board-and-bot-decisions-from-layer-telemetry.html" target="_blank" rel="noopener">Deriving a Game Board and Bot Decisions Purely From Telemetry</a></li>
        <li><a href="https://www.just3ws.com/2026/12/23/mapping-reality-with-pavel-causal-sweeps-and-narrative-diffs.html" target="_blank" rel="noopener">Mapping Reality With Pavel: Causal Sweeps, Narrative Contracts &amp; Season 2</a></li>
        <li><a href="https://www.just3ws.com/2026/12/23/nfrs-slis-slos-dora-devex-goodhart-and-jevons-paradox.html" target="_blank" rel="noopener">NFRs, SLIs, SLOs, OKRs, DORA, and DevEx: Goodhart's Law and Jevons Paradox</a></li>
        <li><a href="https://www.just3ws.com/2026/12/23/wu-wei-cook-ding-katas-koans-and-the-importance-of-understanding.html" target="_blank" rel="noopener">Wu Wei, Cook Ding, Katas, Koans, and the Importance of Understanding</a></li>
        <li><a href="https://www.just3ws.com/2026/12/23/sociotechnical-topologies-system-laws-and-flow-constraints.html" target="_blank" rel="noopener">Socio-Technical Topologies, System Laws, and Flow Constraints</a></li>
        <li><a href="https://www.just3ws.com/ai/2026/08/20/system-cartography-part-6-staffing-the-topology/" target="_blank" rel="noopener">System Cartography Part 6: Staffing the Topology</a> (Conway's Law &amp; decision density)</li>
        <li><a href="https://www.just3ws.com/ai/2026/08/30/conways-law-in-the-trenches-growth-vs-enablement/" target="_blank" rel="noopener">Conway's Law in the Trenches: Splitting Growth and Enablement</a></li>
      </ul>
    </article>
    <article class="card">
      <p class="card-tag">Community &amp; Education</p>
      <h3>Geekfest@OMF, SCMC &amp; OTel Working Group</h3>
      <ul>
        <li><a href="https://www.just3ws.com/2026/11/27/geekfest-at-omf-part-2-a-practical-curriculum-for-working-engineers.html" target="_blank" rel="noopener">Geekfest@OMF Part 2: Practical Curriculum</a> (legacy seams, HAR traces, SOLID)</li>
        <li><a href="https://www.just3ws.com/2026/11/27/geekfest-at-omf-part-3-local-first-ai-and-opentelemetry-demos.html" target="_blank" rel="noopener">Geekfest@OMF Part 3: Local-First AI and OpenTelemetry Demos</a></li>
        <li><a href="https://www.just3ws.com/2026/11/27/geekfest-at-omf-part-4-from-brown-bag-to-community-of-practice-and-handoff.html" target="_blank" rel="noopener">Geekfest@OMF Part 4: Brown-Bag to Working Group Handoff</a></li>
        <li><a href="https://www.just3ws.com/2026/10/20/phalanx-duel-make-the-rules-legible-scmc-presentation-and-game-architecture.html" target="_blank" rel="noopener">Phalanx Duel: Make the Rules Legible (SCMC Talk)</a></li>
      </ul>
    </article>
  </div>
</section>

<section aria-labelledby="primary-sources">
  <h2 id="primary-sources">4. Primary Sources, Original Authors &amp; Canonical Specs</h2>
  <p class="section-lead">Panoramic View Labs synthesizes foundational software engineering, cybernetics, and telemetry standards. Go straight to the original texts and specifications below.</p>
  <div class="table-wrap">
    <table>
      <thead>
        <tr>
          <th>Concept / Standard</th>
          <th>Original Author / Maintainer</th>
          <th>Where to Get the Primary Resource</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Characterization Tests &amp; Seams</strong></td>
          <td>Michael C. Feathers</td>
          <td><em>Working Effectively with Legacy Code</em> (Prentice Hall, 2004, ISBN <code>0-13-117705-2</code>, <a href="https://www.informit.com/store/working-effectively-with-legacy-code-9780131177055" target="_blank" rel="noopener">InformIT</a>) &amp; <a href="https://michaelfeathers.silvrback.com/" target="_blank" rel="noopener">author blog</a></td>
        </tr>
        <tr>
          <td><strong>Aspect-Oriented Programming (AOP)</strong></td>
          <td>Gregor Kiczales et al. (Xerox PARC) &amp; Gaël Fraiteur</td>
          <td><a href="https://doi.org/10.1007/BFb0053381" target="_blank" rel="noopener">ECOOP '97 paper (Springer LNCS 1241, DOI 10.1007/BFb0053381)</a> &amp; <a href="https://postsharp.net/" target="_blank" rel="noopener">PostSharp (.NET)</a></td>
        </tr>
        <tr>
          <td><strong>Strangler Fig Pattern</strong></td>
          <td>Martin Fowler</td>
          <td><a href="https://martinfowler.com/bliki/StranglerFigApplication.html" target="_blank" rel="noopener">martinfowler.com/bliki/StranglerFigApplication.html</a> (2004)</td>
        </tr>
        <tr>
          <td><strong>Conway's Law</strong></td>
          <td>Melvin E. Conway</td>
          <td><a href="https://www.melconway.com/Home/Conways_Law.html" target="_blank" rel="noopener">"How Do Committees Invent?"</a> (<em>Datamation</em>, April 1968, hosted by the author)</td>
        </tr>
        <tr>
          <td><strong>POSIWID &amp; Viable Systems</strong></td>
          <td>Stafford Beer</td>
          <td><em>The Heart of Enterprise</em> (John Wiley &amp; Sons, 1979) &amp; University of Valladolid address (Oct 2001)</td>
        </tr>
        <tr>
          <td><strong>Distributed Tracing Standards</strong></td>
          <td>W3C &amp; OpenTelemetry Contributors</td>
          <td><a href="https://www.w3.org/TR/trace-context/" target="_blank" rel="noopener">W3C Trace Context Spec</a> &amp; <a href="https://opentelemetry.io/docs/concepts/signals/traces/" target="_blank" rel="noopener">OpenTelemetry Traces Concepts</a></td>
        </tr>
        <tr>
          <td><strong>SMT Solver &amp; Proof Assistant</strong></td>
          <td>Leonardo de Moura, Nikolaj Bjørner &amp; Lean Community</td>
          <td><a href="https://github.com/Z3Prover/z3" target="_blank" rel="noopener">Z3Prover/z3</a>, <a href="https://microsoft.github.io/z3guide/docs/logic/intro/" target="_blank" rel="noopener">Z3 Guide</a>, &amp; <a href="https://lean-lang.org/doc/reference/latest/" target="_blank" rel="noopener">Lean 4 Reference</a></td>
        </tr>
        <tr>
          <td><strong>Rails Middleware &amp; Hooks</strong></td>
          <td>Ruby on Rails Contributors</td>
          <td><a href="https://guides.rubyonrails.org/active_support_instrumentation.html" target="_blank" rel="noopener">ActiveSupport::Notifications</a> &amp; <a href="https://guides.rubyonrails.org/rails_on_rack.html" target="_blank" rel="noopener">Rails on Rack</a></td>
        </tr>
        <tr>
          <td><strong>Unit Economics</strong></td>
          <td>FinOps Foundation</td>
          <td><a href="https://www.finops.org/framework/" target="_blank" rel="noopener">FinOps Framework</a> &amp; <a href="https://framework.finops.org/framework/capabilities/unit-economics/" target="_blank" rel="noopener">Unit Economics Capability</a></td>
        </tr>
        <tr>
          <td><strong>SLIs, SLOs &amp; Delivery (DORA / DevEx)</strong></td>
          <td>Google SRE, DORA, Noda, Forsgren, Storey &amp; Greiler</td>
          <td><a href="https://sre.google/sre-book/service-level-objectives/" target="_blank" rel="noopener">Google SRE Book Ch. 4</a>, <a href="https://dora.dev/" target="_blank" rel="noopener">dora.dev</a>, &amp; <a href="https://queue.acm.org/detail.cfm?id=3595878" target="_blank" rel="noopener">ACM Queue DevEx Paper</a></td>
        </tr>
        <tr>
          <td><strong>Goodhart's Law &amp; Jevons Paradox</strong></td>
          <td>Charles Goodhart (1975), Marilyn Strathern (1997), William Stanley Jevons (1865)</td>
          <td><em>Problems of Monetary Management</em> (1975), <em>'Improving ratings'</em> (1997), &amp; <em>The Coal Question</em> (1865)</td>
        </tr>
        <tr>
          <td><strong>Cook Ding, Wu Wei &amp; Code Katas</strong></td>
          <td>Zhuang Zhou, Lin Yutang (1960), Dave Thomas</td>
          <td><a href="https://ctext.org/zhuangzi/nourishing-the-lord-of-life" target="_blank" rel="noopener">Zhuangzi Ch. 3 (Chinese Text Project)</a>, <em>The Importance of Understanding</em> (1960), &amp; <a href="https://codekata.com/" target="_blank" rel="noopener">codekata.com</a></td>
        </tr>
        <tr>
          <td><strong>Team Topologies &amp; Inverse Conway</strong></td>
          <td>Matthew Skelton, Manuel Pais, Jonny LeRoy &amp; Matt Simons</td>
          <td><a href="https://teamtopologies.com" target="_blank" rel="noopener">teamtopologies.com</a> (<em>Team Topologies</em>, IT Revolution Press) &amp; "Architectural Strategy and the Inverse Conway Manoeuvre" (2010)</td>
        </tr>
        <tr>
          <td><strong>Domain-Driven Design &amp; Bounded Contexts</strong></td>
          <td>Eric Evans</td>
          <td><a href="https://www.domainlanguage.com/ddd/" target="_blank" rel="noopener">Domain Language DDD Reference</a> (<em>Domain-Driven Design</em>, Addison-Wesley, 2003)</td>
        </tr>
        <tr>
          <td><strong>Hyrum's Law</strong></td>
          <td>Hyrum Wright</td>
          <td><a href="https://www.hyrumslaw.com/" target="_blank" rel="noopener">hyrumslaw.com</a> (implicit interface contract law)</td>
        </tr>
        <tr>
          <td><strong>Gall's Law &amp; Chesterton's Fence</strong></td>
          <td>John Gall &amp; G.K. Chesterton</td>
          <td><em>Systemantics</em> (1975) &amp; <em>The Thing</em> ("The Drift from Domesticity", 1929)</td>
        </tr>
        <tr>
          <td><strong>Requisite Variety</strong></td>
          <td>W. Ross Ashby</td>
          <td><em>An Introduction to Cybernetics</em> (Chapman &amp; Hall, 1956)</td>
        </tr>
        <tr>
          <td><strong>Little's Law &amp; Theory of Constraints</strong></td>
          <td>John D. C. Little &amp; Eliyahu M. Goldratt</td>
          <td>"A Proof for the Queuing Formula: <code>L = &lambda;W</code>" (<em>Operations Research</em>, 1961) &amp; <em>The Goal</em> (North River Press, 1984)</td>
        </tr>
        <tr>
          <td><strong>Cynefin &amp; Second-Order Cybernetics</strong></td>
          <td>Dave Snowden &amp; Heinz von Foerster</td>
          <td><a href="https://thecynefin.co/about-us/about-cynefin-framework/" target="_blank" rel="noopener">The Cynefin Framework</a> &amp; <em>Observing Systems</em> (Intersystems, 1981)</td>
        </tr>
        <tr>
          <td><strong>Agent Environments &amp; Deterministic Checks</strong></td>
          <td>Lauren Tan (AI Engineer CODE)</td>
          <td><a href="https://www.youtube.com/watch?v=O_zcc6Xl12g" target="_blank" rel="noopener">"All Code Is Slop (Except Mine)"</a> (putting invariants in architecture, lints, runtime artifacts, and formal verification before scaling automation)</td>
        </tr>
      </tbody>
    </table>
  </div>
</section>
