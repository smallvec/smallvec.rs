import Image from "next/image";
import SiteHeader, { Wordmark } from "./components/site-header";

const smallvecOpenCollectiveUrl = "https://opencollective.com/smallvec";
type TeamPerson = {
  handle: string;
  name: string;
  role?: string;
  href: string;
  action: string;
};

const smallvecMaintainers: TeamPerson[] = [
  {
    handle: "alejandro-vaz",
    name: "Alejandro Vaz",
    role: "Executive director",
    href: "https://github.com/sponsors/alejandro-vaz",
    action: "Sponsor on GitHub",
  },
  {
    handle: "GauravPawar101",
    name: "Gaurav Pawar",
    role: "Maintainer",
    href: "https://github.com/sponsors/GauravPawar101",
    action: "Sponsor on GitHub",
  },
  {
    handle: "pedrodesu",
    name: "Pedro Nobre",
    role: "Fuzzer maintainer",
    href: "https://github.com/pedrodesu",
    action: "View GitHub profile",
  },
];

const smallvecContributors: TeamPerson[] = [
  {
    handle: "Divyansh089",
    name: "Divyansh Patel",
    role: "Feature developer",
    href: "https://github.com/Divyansh089",
    action: "View GitHub profile",
  },
  {
    handle: "taylordotfish",
    name: "taylor.fish",
    role: "Add-syntax maintainer",
    href: "https://github.com/taylordotfish",
    action: "View GitHub profile",
  },
  {
    handle: "fereidani",
    name: "Khashayar Fereidani",
    role: "Security expert",
    href: "https://github.com/sponsors/fereidani",
    action: "Sponsor on GitHub",
  },
];

const formerMaintainers: TeamPerson[] = [
  {
    handle: "jdm",
    name: "Josh Bowman-Matthews",
    href: "https://github.com/sponsors/jdm",
    action: "Sponsor on GitHub",
  },
  {
    handle: "mbrubeck",
    name: "Matt Brubeck",
    href: "https://github.com/mbrubeck",
    action: "View GitHub profile",
  },
  {
    handle: "emilio",
    name: "Emilio Cobos Álvarez",
    href: "https://github.com/emilio",
    action: "View GitHub profile",
  },
];

function ArrowUpRight() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" fill="none">
      <path d="M4 12 12 4M5 4h7v7" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

const smallvecPeople = [
  ...smallvecMaintainers,
  ...smallvecContributors,
  ...formerMaintainers.map((person) => ({ ...person, role: "Former maintainer" })),
];

function TeamPersonCard({ person }: { person: TeamPerson }) {
  return (
    <article className="contributor-card">
      <div className="contributor-identity">
        <img className="contributor-avatar" src={`https://github.com/${person.handle}.png?size=192`} alt="" aria-hidden="true" loading="lazy" decoding="async" />
        <span className="contributor-name-group">
          <strong>{person.name}</strong>
          <span className="contributor-role">{person.role}</span>
          <span className="contributor-handle">@{person.handle}</span>
        </span>
      </div>
      <a className="contributor-link" href={person.href} target="_blank" rel="noreferrer">{person.action} <ArrowUpRight /></a>
    </article>
  );
}

export default function Home() {
  return (
    <>
      <SiteHeader />

      <main>
        <section className="hero section-wrap" id="top">
          <div className="hero-copy">
            <p className="eyebrow"><span className="status-dot" /> Open source, maintained in the open</p>
            <h1>Help fund SmallVec’s ongoing <em>maintenance.</em></h1>
            <p className="hero-description">
              SmallVec is used inside the Rust compiler and has more than 175,000
              transitive dependents. The $250 monthly level supports the second
              maintainer’s work. We now need $500 per month to fund SmallVec’s
              ongoing maintenance. One-time sponsorships are appreciated too.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href={smallvecOpenCollectiveUrl} target="_blank" rel="noreferrer">
                Support SmallVec maintenance <ArrowUpRight />
              </a>
            </div>
            <p className="goal-note"><span>Current monthly goal</span> $500 for ongoing maintenance</p>
          </div>

          <figure className="hero-quote">
            <span className="hero-quote-mark" aria-hidden="true">“</span>
            <p className="hero-quote-label">From the Rust Foundation funding team</p>
            <blockquote>
              <p>
                SmallVec is amongst the 30 most downloaded crates on <a href="https://crates.io/" target="_blank" rel="noreferrer">crates.io</a>. It implements a very useful data structure, which we use in many places in the Rust compiler to improve its performance.
              </p>
              <p>
                Due to its low-level nature, the crate contains unsafe code, which needs to be properly maintained and reviewed. It is also important to promptly resolve any potential security vulnerabilities found in such code.
              </p>
            </blockquote>
            <figcaption>
              <cite>Jakub Beránek</cite>
              <span>Funding team, Rust Foundation</span>
            </figcaption>
          </figure>
        </section>

        <section className="about-section" id="about" aria-labelledby="about-title">
          <div className="section-wrap about-inner">
            <div className="about-copy">
              <p className="eyebrow">A vector for small collections</p>
              <h2 id="about-title">What is <em>SmallVec?</em></h2>
              <p>
                <code>SmallVec&lt;T, N&gt;</code> is a vector-like collection that stores up to <code>N</code> elements inline. When it grows beyond that capacity, it can allocate and keep growing, so the collection remains fundamentally unbounded.
              </p>
              <p>
                SmallVec shines when the amount of data is usually low, but many vector-like structures need to be created and can still grow. Its inline capacity saves allocations and improves cache locality. It can also be useful in resource-constrained environments.
              </p>
              <aside className="about-guidance">
                <strong>Choose capacity for the typical case.</strong>
                <p>
                  The median input length is more useful than the average. If a collection often outgrows its inline capacity, benchmark against <code>Vec</code>; if its size is always bounded, consider <code>ArrayVec</code>.
                </p>
              </aside>
            </div>
            <div className="about-examples">
              <figure className="about-example">
                <p className="about-example-label">HTTP request headers</p>
                <pre><code>{"use smallvec::SmallVec;\n\ntype Header = (String, String);\n\nstruct RequestHeaders {\n    fields: SmallVec<Header, 8>,\n}"}</code></pre>
                <figcaption>
                  Requests often have a handful of header fields, but the count can vary. Up to eight header values fit inline; the collection can still grow when needed.
                </figcaption>
              </figure>
              <figure className="about-example">
                <p className="about-example-label">Graph neighbor lists</p>
                <pre><code>{"use smallvec::SmallVec;\n\ntype NodeId = usize;\n\nstruct Graph {\n    // Each node has a small number of outgoing edges.\n    edges: Vec<SmallVec<NodeId, 4>>,\n}"}</code></pre>
                <figcaption>
                  Most nodes can keep their edges inline; a node with more than four edges can still grow when needed.
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section className="stats-strip" id="impact" aria-label="SmallVec usage statistics">
          <div className="stats-inner">
            <div className="stat-item"><strong>1.8<span>B</span></strong><span>downloads overall</span></div>
            <div className="stat-item"><strong>175<span>k</span></strong><span>transitive dependents</span></div>
            <div className="stat-item"><strong>40<span>%</span></strong><span>of the Rust ecosystem</span></div>
            <div className="stat-item"><strong>525<span>M</span></strong><span>downloads in the last 90 days</span></div>
          </div>
          <p className="stats-source">
            Figures as of November 2026. Download counts: <a href="https://crates.io/crates/smallvec" target="_blank" rel="noreferrer">crates.io</a>.
            Dependent crate count and ecosystem share: <a href="https://lib.rs/crates/smallvec" target="_blank" rel="noreferrer">lib.rs</a>.
          </p>
        </section>

        <section className="use-section use-section-highlight" id="uses" aria-labelledby="uses-title">
          <div className="section-wrap use-inner">
            <div className="use-heading">
              <div>
                <p className="eyebrow">Across the Rust ecosystem</p>
                <h2 id="uses-title">Where SmallVec is used</h2>
              </div>
              <p>SmallVec is used directly in major Rust software and reaches many more projects through shared libraries and framework dependencies.</p>
            </div>
            <div className="use-grid">
              <article className="use-card">
                <div className="use-logo-row" aria-hidden="true">
                  <Image src="/rust.svg" alt="" width={42} height={42} />
                </div>
                <div className="use-card-copy">
                  <span className="use-category">Compiler</span>
                  <h3>Rust compiler</h3>
                  <p><code>rustc_arena</code> uses SmallVec to collect values before storing them in the compiler’s arena.</p>
                  <a className="use-link" href="https://github.com/rust-lang/rust/blob/main/compiler/rustc_arena/src/lib.rs" target="_blank" rel="noreferrer">
                    View Rust source <ArrowUpRight />
                  </a>
                </div>
              </article>
              <article className="use-card">
                <div className="use-logo-row use-logo-row-pair" aria-hidden="true">
                  <Image src="/android.svg" alt="" width={28} height={28} />
                  <Image src="/chromium.svg" alt="" width={28} height={28} />
                </div>
                <div className="use-card-copy">
                  <span className="use-category">Platforms and browsers</span>
                  <h3>Android &amp; Chromium</h3>
                  <p>Android uses SmallVec through libquiche; Chromium’s Rust text shaping code uses it in harfrust.</p>
                  <div className="use-links">
                    <a className="use-link" href="https://android.googlesource.com/platform/external/rust/crates/smallvec/+/8ae8fd457012fe96106f1d6628321e7ca0e3de7d" target="_blank" rel="noreferrer">
                      Android source <ArrowUpRight />
                    </a>
                    <a className="use-link" href="https://chromium.googlesource.com/chromium/src/+/fb4e6cbe1ec82809d230820432f8770e7cad50bb/third_party/rust/chromium_crates_io/vendor/harfrust-v0_14/src/language.rs" target="_blank" rel="noreferrer">
                      Chromium source <ArrowUpRight />
                    </a>
                  </div>
                </div>
              </article>
              <article className="use-card">
                <div className="use-logo-row use-logo-row-hyper" aria-hidden="true">
                  <Image src="/hyperium-logo.png" alt="" width={48} height={48} />
                </div>
                <div className="use-card-copy">
                  <span className="use-category">Rust web servers</span>
                  <h3>Across the web stack</h3>
                  <p>SmallVec is used by most of Rust’s web-server ecosystem. Hyper depends on it directly and powers many of the servers and frameworks behind Rust web apps.</p>
                  <div className="use-links">
                    <a className="use-link" href="https://crates.io/crates/hyper" target="_blank" rel="noreferrer">
                      Hyper crate <ArrowUpRight />
                    </a>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="story-section section-wrap" id="story">
          <div className="section-heading">
            <p className="eyebrow">How the maintenance gap began</p>
            <h2>One maintainer ran out of time.<br /><em>SmallVec went dark.</em></h2>
          </div>
          <div className="story-content">
            <div className="story-timeline">
              <span className="timeline-rule" />
              <span className="timeline-dot" />
              <div><strong>Nov 2025–Aug 2026</strong><span>the repository was nearly inactive</span></div>
            </div>
            <div className="story-text">
              <p>
                I'm Alejandro, I'm the maintainer of SmallVec, a widely used Rust crate with 1.8B downloads and more than 175k transitive dependents used by 40% of all the crates on the ecosystem. Although it is so widespread, SmallVec is one of those pieces of invisible foundational infrastructure that sits at the bottom of dependency graphs unattended.
              </p>
              <p>
                SmallVec recently went through a 10-month period practically abandoned and without maintainer, time in which some security vulnerabilities appeared and the data structure fell behind the standard library API parity whilst the backlog of PRs and issues reached just over two years.
              </p>
              <p>
                I'm its new maintainer and my goal is to make SmallVec financially sustainable long-term so this critical piece of Rust infrastructure doesn't go unmaintained.
              </p>
              <p>
                Our current goal is to raise $500/month to fund SmallVec’s ongoing maintenance and keep it healthy.
              </p>
            </div>
          </div>
        </section>

        <section className="work-section" id="work">
          <div className="section-wrap work-inner">
            <div className="work-intro">
              <p className="eyebrow">Since taking over</p>
              <h2>The work is moving.<br /><em>Let’s keep it moving.</em></h2>
              <p>In two months, the backlog was cleared, releases moved forward, and testing grew stronger. Here’s what that work looks like.</p>
            </div>
            <div className="work-details">
              <div className="work-grid">
                <article className="work-card"><strong>40+</strong><h3>Contributors</h3><p>People now contributing to SmallVec’s ongoing development.</p></article>
                <article className="work-card"><strong>&lt;48h</strong><h3>Response time</h3><p>Keeping questions and reviews moving.</p></article>
                <article className="work-card"><strong>~200</strong><h3>Issues triaged</h3><p>Cleared a backlog that had grown for more than two years.</p></article>
                <article className="work-card"><strong>~200</strong><h3>PRs merged</h3><p>Total since taking over.</p></article>
                <article className="work-card"><strong>11</strong><h3>Releases</h3><p>Published since taking over.</p></article>
                <article className="work-card"><strong>CI + fuzzer</strong><h3>New test infrastructure</h3><p>More coverage and stronger checks.</p></article>
              </div>
              <p className="release-note"><span className="release-icon">✓</span><span><strong>Security fixes shipped.</strong> Several vulnerabilities fixed, with a new fuzzer and CI adding stronger checks.</span></p>
              <p className="release-note"><span className="release-icon">↗</span><span><strong>Releases moving forward.</strong> Managed v1.16 and the v2 release series from alpha.13, with around 75M downloads across those releases.</span></p>
              <p className="work-source">
                Repository and maintenance figures as of November 2026, from the <a href="https://github.com/servo/rust-smallvec" target="_blank" rel="noreferrer">SmallVec GitHub repository</a>. Release download counts are from <a href="https://crates.io/crates/smallvec" target="_blank" rel="noreferrer">crates.io</a>.
              </p>
            </div>
          </div>
        </section>

        <section className="goals-section" id="goals" aria-labelledby="goals-title">
          <div className="section-wrap goals-inner">
            <div className="goals-heading">
              <p className="eyebrow">Monthly funding goals</p>
              <h2 id="goals-title">What each goal <em>makes possible.</em></h2>
            </div>
            <ol className="goals-timeline" aria-label="SmallVec monthly funding goals">
              <li className="goal-step goal-step-complete">
                <span className="goal-marker" aria-hidden="true" />
                <span className="goal-stage">Goal reached</span>
                <h3 className="goal-amount">$250<span>/ month</span></h3>
                <p>Support the second maintainer’s work.</p>
              </li>
              <li className="goal-step goal-step-current">
                <span className="goal-marker" aria-hidden="true" />
                <span className="goal-stage">Current goal</span>
                <h3 className="goal-amount">$500<span>/ month</span></h3>
                <p>Fund SmallVec’s ongoing maintenance.</p>
              </li>
              <li className="goal-step">
                <span className="goal-marker" aria-hidden="true" />
                <span className="goal-stage">Next goal</span>
                <h3 className="goal-amount">$1,000<span>/ month</span></h3>
                <p>Improve work conditions for both maintainers.</p>
              </li>
              <li className="goal-step">
                <span className="goal-marker" aria-hidden="true" />
                <span className="goal-stage">Future goal</span>
                <h3 className="goal-amount">$1,750<span>/ month</span></h3>
                <p>Start a security vulnerability bug bounty program.</p>
              </li>
              <li className="goal-step goal-step-undiscovered" aria-hidden="true">
                <span className="goal-marker" aria-hidden="true" />
              </li>
            </ol>
          </div>
        </section>

        <section className="contributors-section section-wrap" id="contributors">
          <div className="contributors-heading">
            <div>
              <p className="eyebrow">The people behind SmallVec</p>
              <h2>Meet the SmallVec team</h2>
            </div>
          </div>
          <div className="contributors-grid">
            {smallvecPeople.map((person) => <TeamPersonCard key={person.handle} person={person} />)}
            <article className="contributor-card contributor-partner-card">
              <div className="contributor-identity">
                <span className="contributor-company-mark" aria-hidden="true">A</span>
                <span className="contributor-name-group">
                  <strong>Aeon Inc.</strong>
                  <span className="contributor-role">Security research partner</span>
                </span>
              </div>
            </article>
          </div>
        </section>

        <section className="project-sponsors-section section-wrap" aria-labelledby="project-sponsors-title">
          <div className="project-sponsors-heading">
            <p className="eyebrow">Current sponsors</p>
            <h2 id="project-sponsors-title">Thank you for supporting SmallVec.</h2>
          </div>
          <div className="project-sponsors-grid">
            <a className="project-sponsor-card" href="https://servo.org/" target="_blank" rel="noreferrer">
              <div className="project-sponsor-brand">
                <Image src="/servo-logo.svg" alt="Servo" width={284} height={63} />
              </div>
              <span>Visit website <ArrowUpRight /></span>
            </a>
            <a className="project-sponsor-card" href="https://github.com/seferino-fernandez" target="_blank" rel="noreferrer">
              <div className="project-sponsor-brand">
                <img src="https://github.com/seferino-fernandez.png?size=192" alt="" aria-hidden="true" width={72} height={72} loading="lazy" decoding="async" />
                <strong>@seferino-fernandez</strong>
              </div>
              <span>View GitHub profile <ArrowUpRight /></span>
            </a>
          </div>
        </section>

        <section className="funding-section section-wrap" id="funding">
          <div className="funding-card">
            <div className="funding-copy">
              <p className="eyebrow"><span className="status-dot" /> Help keep SmallVec healthy</p>
              <h2>Make the work behind<br /><em>SmallVec sustainable.</em></h2>
              <p>Monthly support gives the work that keeps a widely used crate dependable—issue triage, reviews, testing, security fixes, and releases—a planned place in ongoing maintenance. One-time sponsorships are appreciated too.</p>
            </div>
            <div className="funding-ask">
              <span className="ask-label">MONTHLY GOAL</span>
              <div className="ask-amount">$500<span>/ month</span></div>
              <div className="ask-rule" />
              <div className="sponsor-benefits">
                <h3>Sponsor benefits</h3>
                <ul>
                  <li>Logo on the SmallVec website and crates.io README</li>
                  <li>Priority support</li>
                  <li>Monthly Open Collective updates</li>
                </ul>
              </div>
              <p>The $250 monthly level supports the second maintainer’s work. We now need $500 per month for SmallVec’s ongoing maintenance.</p>
              <a className="button button-light" href={smallvecOpenCollectiveUrl} target="_blank" rel="noreferrer">
                Support SmallVec maintenance <ArrowUpRight />
              </a>
              <span className="github-handle">Supporting <strong>SmallVec maintenance</strong></span>
            </div>
            <span className="funding-decoration" aria-hidden="true">✳</span>
          </div>
        </section>

        <section className="faq-section section-wrap" id="faq" aria-labelledby="faq-title">
          <div className="faq-inner">
            <p className="eyebrow">Before you sponsor</p>
            <h2 id="faq-title">Questions, answered</h2>
            <div className="faq-list">
              <details className="faq-item">
                <summary>Who receives the money?</summary>
                <p>Support is processed through SmallVec’s Open Collective and funds the crate’s ongoing maintenance. Alejandro and Gaurav maintain SmallVec.</p>
              </details>
              <details className="faq-item">
                <summary>Can I give once?</summary>
                <p>Yes—one-time sponsorships are appreciated. Choose the one-time option on Open Collective; monthly support contributes to the current $500 goal for SmallVec’s ongoing maintenance.</p>
              </details>
              <details className="faq-item">
                <summary>What am I funding?</summary>
                <p>Issue triage, reviews, testing, security fixes, and releases. The $250 monthly level supports the second maintainer’s work; we now need $500 per month to fund this ongoing maintenance.</p>
              </details>
            </div>
          </div>
        </section>

      </main>

      <footer className="site-footer section-wrap">
        <Wordmark />
        <nav className="footer-links" aria-label="Project links">
          <a href="https://crates.io/crates/smallvec" target="_blank" rel="noreferrer">SmallVec on crates.io</a>
          <a href="https://github.com/servo" target="_blank" rel="noreferrer">Servo on GitHub</a>
        </nav>
        <a className="back-to-top" href="#top">Back to top ↑</a>
      </footer>
    </>
  );
}
