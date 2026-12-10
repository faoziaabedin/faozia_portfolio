import React, { useState } from 'react';
import ShipIt from './ShipIt';

// ============================================================================
// CONTENT (edit me!)
// ============================================================================

const LINKS = {
  github: 'https://github.com/faoziaabedin',
  linkedin: 'https://linkedin.com/in/faozia-abedin',
  email: 'faoziaabedin2@gmail.com',
  resume: '/resume.pdf',
};

// Experience, written as release notes. Newest first.
const CHANGELOG = [
  {
    version: 'v3.0.0',
    tag: 'next',
    when: 'Winter 2027',
    title: 'TD, round three',
    sub: 'Software Engineering Intern · team to be announced',
    points: ["Coming back to TD for a third term in a row. I'll fill this in once I'm in it."],
    stack: [],
  },
  {
    version: 'v2.0.0',
    tag: 'latest',
    when: 'Fall 2026',
    title: 'Shipping season at TD',
    sub: 'Software Engineering Intern · Fraud Detection Platform',
    points: [
      'Led 6 production releases of a Java/Maven fraud-detection microservice, upgrading vulnerable direct and transitive dependencies without breaking the build or the shared enterprise libraries',
      'Shipped each release end to end: peer-reviewed GitHub PRs, artifact publishing, infrastructure updates, and automated deploys through GitHub Actions CI/CD',
      'Triaged security findings across 4+ fraud services with Veracode SAST/SCA, traced CVEs back to the dependency causing them, fixed what we owned, and documented 50+ risk mitigations',
      'Kept an eye on every release after it landed using Dynatrace, checking service health and performance in production',
    ],
    stack: ['Java', 'Maven', 'GitHub Actions', 'Veracode', 'Dynatrace'],
  },
  {
    version: 'v1.0.0',
    when: 'Summer 2026',
    title: 'First term at TD',
    sub: 'Software Engineering Intern · Customer Identity & Access Management',
    points: [
      'Built a QA reconciliation framework for 2,500+ PingAM authentication journeys with deduplication and gap analysis, so nobody had to audit them by hand anymore',
      'Wrote a Postman Collection Generator that turns authentication graphs into runnable API test workflows (sub-journeys and dynamic callbacks included), cutting setup time by 45%',
      'Taught a Journey Translator agent to classify nodes and spot patterns across graph types, improving validation accuracy by 33% on messy multi-branch flows',
    ],
    stack: ['PingAM', 'Postman', 'Python', 'ML'],
  },
  {
    version: 'v0.9.0',
    when: 'Summer 2025',
    title: 'Front end at Aview',
    sub: 'Front End Developer · Aview International',
    points: [
      'Built a responsive, mobile-first web app in React 18, Next.js 14 and TypeScript, using SSR and SSG to keep it fast for 1,000+ daily users',
      'Designed a component library in Figma and built it in React + Tailwind, cutting UI inconsistencies by 40% and lifting Lighthouse accessibility scores by 15%',
      'Shipped 3 production features across 8-week Agile sprints, with lazy loading and code splitting to keep the bundle small',
    ],
    stack: ['React', 'Next.js', 'TypeScript', 'Tailwind', 'Figma'],
  },
  {
    version: 'v0.5.0',
    when: 'Winter 2025',
    title: 'ML research at RBC Borealis',
    sub: "Let's SOLVE It Fellow · RBC Borealis AI",
    points: [
      'Built an XGBoost regression pipeline on 8,000+ clinical burn-care records with Bayesian hyperparameter tuning, reaching R² = 0.806 and an 80% RMSE drop vs. the baseline',
      'Used SHAP to explain the model locally and globally, then caught and fixed a distribution shift that was biasing predictions for rarer graft types',
    ],
    stack: ['Python', 'XGBoost', 'SHAP'],
  },
];

const SIDE_QUESTS = [
  {
    title: 'Women+ in Tech Society',
    role: 'Vice President · Western',
    text: 'Built a mentor-matching system for 100+ people, ran workshops on product architecture and system design, and kept 8+ projects moving.',
  },
  {
    title: 'Ignition Hacks',
    role: 'VP of Sponsorship',
    text: 'Raised $15,000+ from sponsors like Uber, Amazon and MLH, and looked after 20+ sponsor relationships from cold email to event day.',
  },
];

const PROJECTS = [
  {
    name: 'GridlockLondon',
    kind: 'C++ · simulation',
    description: "10,000+ cars moving through London's road network in real time, with optimized graph algorithms and multi-threaded rendering.",
    link: 'https://github.com/faoziaabedin/GridlockLondon',
    row: 'var(--pink)',
  },
  {
    name: 'MediCure',
    kind: 'Python · ML for health',
    description: 'Predicts skin graft outcomes from 8,000+ burn-care records (R² = 0.806), with SHAP explanations clinicians can actually read.',
    link: 'https://github.com/Millicent-Song/MediCure',
    row: '#7fc3ea',
  },
  {
    name: 'CodeTrace',
    kind: 'TypeScript · VS Code',
    description: 'Records a coding session as a timeline of snapshots and uses GPT-4 to write up what you did and why.',
    link: 'https://github.com/faoziaabedin/CodeTrace',
    row: 'var(--yellow)',
  },
  {
    name: 'RecipeRemixer',
    kind: 'FastAPI · React · AI',
    description: 'Rewrites any recipe around your allergies and diet, with substitutions and nutrition tweaks in seconds.',
    link: 'https://github.com/faoziaabedin/RecipeRemixer',
    row: 'var(--pink)',
  },
  {
    name: 'Credit Kickstart',
    kind: 'Product case study',
    description: 'A gamified credit-building app for Gen Z, from user research and the PRD to a go-to-market plan.',
    link: 'https://drive.google.com/file/d/1TBmB6aespfrIJ8eJgBIpen3INV9Ql95H/view?usp=sharing',
    row: '#7fc3ea',
  },
];

const WINS = [
  { num: '$7,000', text: 'TD Women in Data Analytics Award, 2025' },
  { num: 'Top 5', text: 'TD Innovation Challenge' },
  { num: '1st', text: 'ADA Mentorship Hackathon, 2024' },
  { num: 'Fellow', text: 'RBC Borealis AI, 2025' },
  { num: 'STEM/AI', text: 'Accenture Student Leadership Program, 2024' },
];

// `fall: true` = something I used every day at TD this fall
const TOOLS = [
  { t: 'Java', fall: true },
  { t: 'Maven', fall: true },
  { t: 'GitHub Actions', fall: true },
  { t: 'Veracode', fall: true },
  { t: 'Dynatrace', fall: true },
  { t: 'Python' },
  { t: 'TypeScript' },
  { t: 'React' },
  { t: 'Next.js' },
  { t: 'Node.js' },
  { t: 'C++' },
  { t: 'SQL' },
  { t: 'PostgreSQL' },
  { t: 'Go' },
  { t: 'Rust' },
  { t: 'Docker' },
  { t: 'Tailwind' },
  { t: 'Figma' },
  { t: 'XGBoost' },
  { t: 'SHAP' },
  { t: 'Postman' },
  { t: 'Jira' },
];

// ============================================================================
// PAGE
// ============================================================================

function Entry({ e, defaultOpen }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className={`entry${open ? ' open' : ''}`}>
      <button className="entry-btn" onClick={() => setOpen(!open)} aria-expanded={open}>
        <span className="version">
          {e.version}
          {e.tag && <span className="tag">{e.tag}</span>}
          <span className="mono" style={{ display: 'block', fontWeight: 400, marginTop: 4, color: 'var(--ink-soft)' }}>
            {e.when}
          </span>
        </span>
        <span className="entry-title">
          {e.title}
          <small>{e.sub}</small>
        </span>
        <span className="toggle" aria-hidden="true">+</span>
      </button>
      {open && (
        <div className="entry-body">
          <ul>
            {e.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
          {e.stack.length > 0 && (
            <div className="stack">
              {e.stack.map((s) => (
                <span key={s} className="pill">{s}</span>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function App() {
  return (
    <>
      <header className="masthead">
        <div className="wrap">
          <a href="#top" className="mono" style={{ fontWeight: 600 }}>Faozia Abedin</a>
          <span className="mono issue">Issue 03 · Winter 2026 · Toronto</span>
          <nav className="mono">
            <a href="#play">Play</a>
            <a href="#changelog">Work</a>
            <a href="#projects">Projects</a>
            <a href="#hi" className="nav-extra">Contact</a>
          </nav>
        </div>
      </header>

      <main id="top">
        {/* ------------------------------------------------------------ hero */}
        <section className="hero">
          <div className="wrap">
            <div className="hero-row">
              <div>
                <h1 className="serif">
                  Faozia <span className="riso" data-text="ships">ships</span>
                  <br />
                  things.
                </h1>
                <p className="lede">
                  CS at Western, software engineering intern at TD. I spent this fall getting code safely into
                  production, and I'm staying on for the <em>winter</em>. Off the clock I organize hackathons and
                  draw interfaces in Figma.
                </p>
                <div className="btns">
                  <a className="btn btn-solid" href="#play">Play the game ↓</a>
                  <a className="btn" href={LINKS.resume} target="_blank" rel="noopener noreferrer">Resume</a>
                  <a className="btn" href={LINKS.github} target="_blank" rel="noopener noreferrer">GitHub</a>
                  <a className="btn" href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
                </div>
              </div>
              <figure className="photo" style={{ margin: 0 }}>
                <img src="/faozia.jpg" alt="Faozia Abedin" />
                <figcaption className="photo-cap mono">fig. 1 · hover me</figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------------ game */}
        <section className="section" id="play">
          <div className="wrap">
            <div className="head">
              <span className="mono">01 / Play</span>
              <h2 className="serif">
                Ship <span className="riso" data-text="it">it</span>
              </h2>
              <p>
                This fall I owned releases for a fraud-detection service, from pull request to production. Here's the
                short version. Every hazard is something that actually tried to stop a release.
              </p>
            </div>
            <ShipIt />
          </div>
        </section>

        {/* ------------------------------------------------------- changelog */}
        <section className="section" id="changelog">
          <div className="wrap">
            <div className="head">
              <span className="mono">02 / Work</span>
              <h2 className="serif">Changelog</h2>
              <p>Every version of me so far. Tap a release to read the notes.</p>
            </div>
            <div className="log">
              {CHANGELOG.map((e, i) => (
                <Entry key={e.version} e={e} defaultOpen={i === 1} />
              ))}
            </div>

            <div className="side-quests">
              <span className="mono">Side quests</span>
              {SIDE_QUESTS.map((q) => (
                <div key={q.title}>
                  <h3>{q.title}</h3>
                  <p className="mono" style={{ fontSize: 12, marginBottom: 8 }}>{q.role}</p>
                  <p>{q.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* -------------------------------------------------------- projects */}
        <section className="section" id="projects">
          <div className="wrap">
            <div className="head">
              <span className="mono">03 / Projects</span>
              <h2 className="serif">
                Things I <span className="riso" data-text="made">made</span>
              </h2>
            </div>
            <div>
              {PROJECTS.map((p) => (
                <a
                  key={p.name}
                  className="index-row"
                  href={p.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ '--row': p.row }}
                >
                  <span className="mono kind">{p.kind}</span>
                  <span className="name">{p.name}</span>
                  <span className="desc">{p.description}</span>
                  <span className="arrow" aria-hidden="true">→</span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------------ wins */}
        <section className="section" id="wins">
          <div className="wrap">
            <div className="head">
              <span className="mono">04 / Wins</span>
              <h2 className="serif">The good news</h2>
            </div>
          </div>
          <div className="wrap">
            <div className="wins">
              {WINS.map((w) => (
                <div key={w.text} className="win">
                  <span className="num">{w.num}</span>
                  <p>{w.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* --------------------------------------------------------- toolbox */}
        <section className="section" id="tools">
          <div className="wrap">
            <div className="head">
              <span className="mono">05 / Tools</span>
              <h2 className="serif">What I reach for</h2>
            </div>
            <p className="tools">
              {TOOLS.map((x, i) => (
                <React.Fragment key={x.t}>
                  <span className={x.fall ? 'fall' : ''}>{x.t}</span>
                  {i < TOOLS.length - 1 ? ', ' : '.'}
                </React.Fragment>
              ))}
            </p>
            <p className="tools-key mono">
              <b>highlighted</b> = what I used every day at TD this fall
            </p>
          </div>
        </section>

        {/* --------------------------------------------------------- contact */}
        <section className="contact" id="hi">
          <div className="wrap">
            <span className="mono">06 / Contact</span>
            <a className="hello serif" href={`mailto:${LINKS.email}`}>
              Say <span className="riso" data-text="hi.">hi.</span>
            </a>
            <div className="contact-row">
              <div className="btns">
                <a className="btn btn-solid" href={`mailto:${LINKS.email}`}>Email me</a>
                <a className="btn" href={LINKS.resume} target="_blank" rel="noopener noreferrer">Resume</a>
                <a className="btn" href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
                <a className="btn" href={LINKS.github} target="_blank" rel="noopener noreferrer">GitHub</a>
              </div>
              <span className="mono colophon">Printed in Toronto · © {new Date().getFullYear()} Faozia Abedin</span>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

export default App;
