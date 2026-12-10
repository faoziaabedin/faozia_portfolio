import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  Github,
  Linkedin,
  Mail,
  ArrowUpRight,
  FileText,
  Sun,
  Leaf,
  Snowflake,
} from 'lucide-react';

// ============================================================================
// CONTENT (edit me!)
// ============================================================================

const LINKS = {
  github: 'https://github.com/faoziaabedin',
  linkedin: 'https://linkedin.com/in/faozia-abedin',
  email: 'faoziaabedin2@gmail.com',
  resume: '/resume.pdf',
};

// My TD run, one card per term.
const TD_SEASONS = [
  {
    season: 'summer 2026',
    title: 'Identity & Access',
    team: 'Customer Identity & Access Management',
    Icon: Sun,
    accent: 'var(--butter)',
    tilt: '-1.5deg',
    blurb: 'My first term at TD. I built tooling so the team could test thousands of PingAM login journeys without doing it all by hand.',
    points: [
      'Built a QA reconciliation framework for 2,500+ PingAM authentication journeys with deduplication and gap analysis, so nobody had to audit them manually anymore',
      'Wrote a Postman Collection Generator that turns authentication graphs into runnable API test workflows (sub-journeys and dynamic callbacks included), cutting setup time by 45%',
      'Taught a Journey Translator agent to classify nodes and spot patterns across graph types, improving validation accuracy by 33% on messy multi-branch flows',
    ],
    tags: ['PingAM', 'Postman', 'Python', 'ML'],
  },
  {
    season: 'fall 2026',
    title: 'Shipping season',
    team: 'Fraud Detection Platform',
    Icon: Leaf,
    accent: 'var(--tomato)',
    tilt: '1deg',
    blurb: 'This term was all about deploying. I owned releases for a fraud-detection service, from the first pull request all the way to production.',
    points: [
      'Led 6 production releases of a Java/Maven fraud-detection microservice, upgrading vulnerable direct and transitive dependencies without breaking the build or the shared enterprise libraries',
      'Shipped each release end to end: peer-reviewed GitHub PRs, artifact publishing, infrastructure updates, and automated deploys through GitHub Actions CI/CD',
      'Triaged security findings across 4+ fraud services with Veracode SAST/SCA, traced CVEs back to the dependency causing them, fixed what we owned, and documented 50+ risk mitigations',
      'Kept an eye on every release after it landed using Dynatrace, checking service health and performance in production',
    ],
    tags: ['Java', 'Maven', 'GitHub Actions', 'Veracode', 'Dynatrace'],
  },
  {
    season: 'winter 2027',
    title: 'Round three!',
    team: 'Back at TD for another term',
    Icon: Snowflake,
    accent: 'var(--sky)',
    tilt: '-0.8deg',
    upcoming: true,
    blurb: "I'm staying at TD for the winter term. Three seasons in a row! I'll add the details here once I'm in it.",
    points: [],
    tags: [],
  },
];

const BEFORE_TD = [
  {
    when: 'may to aug 2025',
    title: 'Front End Developer',
    org: 'Aview International',
    accent: 'var(--mint)',
    tilt: '-1deg',
    points: [
      'Built a responsive, mobile-first web app in React 18, Next.js 14 and TypeScript, using SSR and SSG to keep it fast for 1,000+ daily users',
      'Designed a component library in Figma and built it in React + Tailwind, cutting UI inconsistencies by 40% and lifting Lighthouse accessibility scores by 15%',
      'Shipped 3 production features across 8-week Agile sprints with lazy loading and code splitting to keep the bundle small',
    ],
  },
  {
    when: 'feb to apr 2025',
    title: "Let's SOLVE It Fellow",
    org: 'RBC Borealis AI',
    accent: 'var(--lilac)',
    tilt: '1.2deg',
    points: [
      'Built an XGBoost regression pipeline on 8,000+ clinical burn-care records with Bayesian hyperparameter tuning, reaching R² = 0.806 and an 80% RMSE drop vs. the baseline',
      'Used SHAP to explain the model locally and globally, then caught and fixed a distribution shift that was biasing predictions for rarer graft types',
    ],
  },
  {
    when: 'sept 2025 to now',
    title: 'Vice President',
    org: 'Women+ in Tech Society',
    accent: 'var(--pink)',
    tilt: '0.8deg',
    points: [
      'Built a mentor-matching system for 100+ participants and cut coordination time by 30%',
      'Ran workshops on product architecture and system design (90%+ satisfaction) and kept 8+ projects moving in Jira',
    ],
  },
  {
    when: 'dec 2024 to aug 2025',
    title: 'VP of Sponsorship',
    org: 'Ignition Hacks',
    accent: 'var(--butter)',
    tilt: '-1.2deg',
    points: [
      'Raised $15,000+ from sponsors like Uber, Amazon and MLH through cold outreach and pitch decks',
      'Looked after 20+ sponsor relationships and made sure every one of them got the visibility they paid for',
    ],
  },
];

const PROJECTS = [
  {
    name: 'GridlockLondon',
    kind: 'C++ sim',
    description: "Simulates 10,000+ cars moving through London's road network in real time, with optimized graph algorithms and multi-threaded rendering.",
    tech: ['C++', 'OpenGL', 'Graph algorithms', 'Multithreading'],
    link: 'https://github.com/faoziaabedin/GridlockLondon',
    accent: 'var(--pink)',
    shape: 'flower',
  },
  {
    name: 'MediCure',
    kind: 'ML / health',
    description: 'Predicts skin graft outcomes from 8,000+ burn-care records (R² = 0.806), with SHAP explanations so clinicians can see why the model says what it says.',
    tech: ['Python', 'XGBoost', 'SHAP', 'scikit-learn'],
    link: 'https://github.com/Millicent-Song/MediCure',
    accent: 'var(--sky)',
    shape: 'blob',
  },
  {
    name: 'CodeTrace',
    kind: 'VS Code extension',
    description: 'Records your coding session as a timeline of snapshots and uses GPT-4 to write up what you did and why. Handles 100+ file changes a session without slowing down.',
    tech: ['TypeScript', 'Node.js', 'WebSocket', 'OpenAI'],
    link: 'https://github.com/faoziaabedin/CodeTrace',
    accent: 'var(--butter)',
    shape: 'star',
  },
  {
    name: 'RecipeRemixer',
    kind: 'AI app',
    description: 'Rewrites any recipe around your allergies and diet, with substitutions and nutrition tweaks in a few seconds.',
    tech: ['Python', 'FastAPI', 'React', 'OpenAI'],
    link: 'https://github.com/faoziaabedin/RecipeRemixer',
    accent: 'var(--mint)',
    shape: 'blob',
  },
  {
    name: 'Credit Kickstart',
    kind: 'Product case study',
    description: 'A gamified credit-building app for Gen Z, from user research through the PRD to a go-to-market plan.',
    tech: ['Product', 'User research', 'Figma'],
    link: 'https://drive.google.com/file/d/1TBmB6aespfrIJ8eJgBIpen3INV9Ql95H/view?usp=sharing',
    accent: 'var(--lilac)',
    shape: 'flower',
  },
];

const BADGES = [
  { big: '$7,000', small: 'TD Women in Data Analytics Award, 2025', accent: 'var(--mint)', tilt: '-6deg' },
  { big: 'Top 5', small: 'TD Innovation Challenge', accent: 'var(--butter)', tilt: '4deg' },
  { big: '1st place', small: 'ADA Mentorship Hackathon, 2024', accent: 'var(--pink)', tilt: '-3deg' },
  { big: 'Fellow', small: 'RBC Borealis AI, 2025', accent: 'var(--lilac)', tilt: '5deg' },
  { big: 'STEM / AI', small: 'Accenture Student Leadership Program, 2024', accent: 'var(--sky)', tilt: '-4deg' },
];

const TOOLBOX = [
  { label: 'languages', chip: '#ffe3ef', items: ['Java', 'Python', 'TypeScript', 'JavaScript', 'C++', 'SQL', 'Go', 'Rust'] },
  { label: 'building things', chip: '#fff1c7', items: ['React', 'Next.js', 'Node.js', 'Express', 'Tailwind', 'Qt', 'PostgreSQL', 'MySQL'] },
  { label: 'shipping things', chip: '#dff7ec', items: ['Git / GitHub', 'GitHub Actions', 'Maven', 'Docker', 'Veracode', 'Dynatrace', 'Vercel'] },
  { label: 'everything else', chip: '#ece6ff', items: ['XGBoost', 'SHAP', 'Figma', 'Jira', 'Postman', 'GoogleTest', 'User research'] },
];

const MARQUEE = ['currently shipping at TD', 'hackathon organizer', 'Figma before code', 'Women+ in Tech', 'CS @ Western', 'fraud detection', 'pop a bubble up top'];

// ============================================================================
// LITTLE HELPERS
// ============================================================================

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.pop-in');
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('seen');
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

const rand = (min, max) => Math.random() * (max - min) + min;
const POP_WORDS = ['pop!', 'plip', 'boop', 'pop!', 'yay', 'blub'];

function makeBubble(id) {
  return {
    id,
    size: rand(34, 110),
    left: rand(0, 96),
    duration: rand(11, 22),
    delay: -rand(0, 20),
  };
}

function Bubbles({ onPop }) {
  const [bubbles, setBubbles] = useState(() => Array.from({ length: 14 }, (_, i) => makeBubble(i)));
  const [popped, setPopped] = useState({});
  const [words, setWords] = useState([]);
  const fieldRef = useRef(null);
  const nextId = useRef(100);

  const pop = useCallback(
    (b, e) => {
      const rect = fieldRef.current.getBoundingClientRect();
      const wid = nextId.current++;
      setWords((w) => [
        ...w,
        { id: wid, x: e.clientX - rect.left, y: e.clientY - rect.top, text: POP_WORDS[wid % POP_WORDS.length] },
      ]);
      setPopped((p) => ({ ...p, [b.id]: true }));
      onPop();
      setTimeout(() => setWords((w) => w.filter((x) => x.id !== wid)), 700);
      setTimeout(() => {
        const fresh = makeBubble(nextId.current++);
        fresh.delay = 0;
        setBubbles((list) => list.map((x) => (x.id === b.id ? fresh : x)));
      }, 400);
    },
    [onPop]
  );

  return (
    <div className="bubble-field" ref={fieldRef} aria-hidden="true">
      {bubbles.map((b) => (
        <div
          key={b.id}
          className={`bubble${popped[b.id] ? ' popped' : ''}`}
          onClick={(e) => pop(b, e)}
          style={{
            width: b.size,
            height: b.size,
            left: `${b.left}%`,
            animationDuration: `${b.duration}s`,
            animationDelay: `${b.delay}s`,
          }}
        />
      ))}
      {words.map((w) => (
        <span key={w.id} className="pop-word" style={{ left: w.x, top: w.y }}>
          {w.text}
        </span>
      ))}
    </div>
  );
}

function Squiggle({ color = 'var(--pink)' }) {
  return (
    <svg viewBox="0 0 300 30" preserveAspectRatio="none" aria-hidden="true">
      <path
        d="M4 18 C 30 4, 50 30, 76 16 S 122 4, 148 16 S 196 30, 222 15 S 270 4, 296 16"
        fill="none"
        stroke={color}
        strokeWidth="12"
        strokeLinecap="round"
      />
    </svg>
  );
}

function Shape({ type }) {
  const common = { fill: 'var(--paper)', stroke: 'var(--ink)', strokeWidth: 3, opacity: 0.9 };
  if (type === 'flower') {
    return (
      <svg className="shape" viewBox="0 0 100 100" aria-hidden="true">
        {[0, 60, 120, 180, 240, 300].map((r) => (
          <ellipse key={r} cx="50" cy="26" rx="14" ry="22" transform={`rotate(${r} 50 50)`} {...common} />
        ))}
        <circle cx="50" cy="50" r="12" fill="var(--butter)" stroke="var(--ink)" strokeWidth="3" />
      </svg>
    );
  }
  if (type === 'star') {
    return (
      <svg className="shape" viewBox="0 0 100 100" aria-hidden="true">
        <path d="M50 6 L60 38 L94 40 L66 60 L76 94 L50 74 L24 94 L34 60 L6 40 L40 38 Z" strokeLinejoin="round" {...common} />
      </svg>
    );
  }
  return (
    <svg className="shape" viewBox="0 0 100 100" aria-hidden="true">
      <path d="M52 8 C74 6 94 24 92 48 C90 72 74 94 50 92 C26 90 8 76 10 52 C12 28 30 10 52 8 Z" {...common} />
      <circle cx="38" cy="36" r="7" fill="var(--ink)" />
    </svg>
  );
}

function Arrow() {
  return (
    <svg width="46" height="28" viewBox="0 0 46 28" aria-hidden="true">
      <path d="M2 6 C 14 26, 30 26, 42 12" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M34 10 L42 12 L40 20" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// ============================================================================
// PAGE
// ============================================================================

function App() {
  const [pops, setPops] = useState(0);
  const onPop = useCallback(() => setPops((n) => n + 1), []);
  useReveal();

  const popNote =
    pops === 0
      ? 'psst, the bubbles pop'
      : pops < 10
      ? `${pops} bubble${pops === 1 ? '' : 's'} popped`
      : pops < 30
      ? `${pops} popped. okay you're having fun`
      : `${pops}!! the internships are further down, i promise`;

  return (
    <>
      <nav className="nav" aria-label="Main">
        <div className="nav-pill">
          <a href="#top" className="nav-name">faozia</a>
          <a href="#td">TD</a>
          <a href="#projects">projects</a>
          <a href="#shelf" className="nav-hide-sm">wins</a>
          <a href="#hi">say hi</a>
        </div>
      </nav>

      <main id="top">
        {/* ------------------------------------------------------------ hero */}
        <header className="hero">
          <Bubbles onPop={onPop} />
          <div className="wrap hero-grid">
            <div>
              <span className="status-chip">
                <span className="status-dot" />
                SWE intern at TD, fall + winter
              </span>
              <h1 className="display">
                hi, i'm
                <br />
                <span className="squiggle">
                  faozia
                  <Squiggle />
                </span>
                .
              </h1>
              <p className="hero-lede">
                I'm a CS student at <strong>Western</strong> who loves the part where a design turns into something real.
                Lately that means <strong>shipping releases at TD</strong>, and on weekends it means running hackathons and
                pushing pixels in Figma.
              </p>
              <div className="btn-row">
                <a className="btn btn-pink" href="#td">
                  see what i've been up to
                </a>
                <a className="btn" href={LINKS.resume} target="_blank" rel="noopener noreferrer">
                  <FileText size={18} /> resume
                </a>
              </div>
              <div className="icon-row">
                <a className="icon-btn" href={LINKS.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                  <Github size={20} />
                </a>
                <a className="icon-btn" href={LINKS.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                  <Linkedin size={20} />
                </a>
                <a className="icon-btn" href={`mailto:${LINKS.email}`} aria-label="Email">
                  <Mail size={20} />
                </a>
              </div>
              <p className="pop-count" aria-live="polite">{popNote}</p>
            </div>

            <div className="polaroid-spot">
              <figure className="polaroid" style={{ margin: 0 }}>
                <span className="tape" />
                <img src="/faozia.jpg" alt="Faozia smiling" />
                <figcaption>hi from toronto!</figcaption>
              </figure>
              <span className="sticker sticker-western">
                CS @
                <br />
                Western
              </span>
            </div>
          </div>
        </header>

        {/* --------------------------------------------------------- marquee */}
        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            {[...MARQUEE, ...MARQUEE].map((m, i) => (
              <span key={i}>
                {m}
                <span className="dot" />
              </span>
            ))}
          </div>
        </div>

        {/* ------------------------------------------------------ TD seasons */}
        <section className="section" id="td">
          <div className="wrap">
            <div className="section-head pop-in">
              <h2 className="display">
                three seasons at <span className="highlight" style={{ '--hl': 'var(--mint)' }}>TD</span>
              </h2>
              <span className="note hand">
                summer, fall, and now winter too <Arrow />
              </span>
            </div>

            <div className="seasons">
              {TD_SEASONS.map((s) => (
                <article
                  key={s.season}
                  className={`card pop-in${s.upcoming ? ' upcoming' : ''}`}
                  style={{ '--accent': s.accent, '--tilt': s.tilt }}
                >
                  {s.upcoming && (
                    <div className="snow" aria-hidden="true">
                      {Array.from({ length: 10 }, (_, i) => (
                        <i key={i} style={{ left: `${8 + i * 9}%`, animationDuration: `${5 + (i % 4)}s`, animationDelay: `${-i * 0.7}s` }} />
                      ))}
                    </div>
                  )}
                  <div className="season-top">
                    <span className="season-icon">
                      <s.Icon size={24} strokeWidth={2.4} />
                    </span>
                    <span className="season-label">{s.season}</span>
                  </div>
                  <h3 className="display">{s.title}</h3>
                  <p className="team">{s.team}</p>
                  <p className="blurb">{s.blurb}</p>
                  {s.points.length > 0 && (
                    <ul className="dots-list">
                      {s.points.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                  )}
                  {s.upcoming && <span className="coming-soon">starts january</span>}
                  {s.tags.length > 0 && (
                    <div className="chips">
                      {s.tags.map((t) => (
                        <span key={t} className="chip">{t}</span>
                      ))}
                    </div>
                  )}
                </article>
              ))}
            </div>

            <div className="section-head pop-in" style={{ marginTop: 100, marginBottom: 0 }}>
              <h2 className="display" style={{ fontSize: 'clamp(36px, 5vw, 54px)' }}>
                and before that<span style={{ color: 'var(--pink)' }}>...</span>
              </h2>
            </div>
            <div className="trail" style={{ marginTop: 34 }}>
              {BEFORE_TD.map((x) => (
                <article key={x.title} className="card pop-in" style={{ '--accent': x.accent, '--tilt': x.tilt }}>
                  <span className="when">{x.when}</span>
                  <h3 className="display">{x.title}</h3>
                  <p className="team">{x.org}</p>
                  <ul className="dots-list">
                    {x.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* -------------------------------------------------------- projects */}
        <section className="section" id="projects">
          <div className="wrap">
            <div className="section-head pop-in">
              <h2 className="display">
                things i <span className="highlight" style={{ '--hl': 'var(--butter)' }}>made</span>
              </h2>
              <span className="note hand">
                click one, they all go somewhere <Arrow />
              </span>
            </div>

            <div className="projects">
              {PROJECTS.map((p, i) => (
                <a
                  key={p.name}
                  href={p.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card project pop-in"
                  style={{ '--accent': p.accent, '--tilt': `${i % 2 ? 1 : -1}deg` }}
                >
                  <div className="blob">
                    <Shape type={p.shape} />
                    <span className="kind">{p.kind}</span>
                  </div>
                  <h3 className="display">
                    {p.name} <ArrowUpRight size={22} />
                  </h3>
                  <p>{p.description}</p>
                  <div className="chips">
                    {p.tech.map((t) => (
                      <span key={t} className="chip">{t}</span>
                    ))}
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* ----------------------------------------------------------- shelf */}
        <section className="section" id="shelf">
          <div className="wrap">
            <div className="section-head pop-in" style={{ textAlign: 'center' }}>
              <h2 className="display">
                the <span className="highlight" style={{ '--hl': 'var(--lilac)' }}>trophy</span> shelf
              </h2>
              <span className="note hand">small wins, big feelings</span>
            </div>
            <div className="shelf">
              {BADGES.map((b) => (
                <div key={b.small} className="badge pop-in" style={{ '--accent': b.accent, '--tilt': b.tilt }}>
                  <span className="big">{b.big}</span>
                  <span className="small">{b.small}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* --------------------------------------------------------- toolbox */}
        <section className="section" id="toolbox">
          <div className="wrap">
            <div className="section-head pop-in">
              <h2 className="display">
                my <span className="highlight" style={{ '--hl': 'var(--pink)' }}>toolbox</span>
              </h2>
            </div>
            <div className="toolbox">
              {TOOLBOX.map((t, i) => (
                <div key={t.label} className="card jar pop-in" style={{ '--accent': ['var(--pink)', 'var(--butter)', 'var(--mint)', 'var(--lilac)'][i], '--tilt': '0deg' }}>
                  <h4>{t.label}</h4>
                  <div className="chips" style={{ marginTop: 0 }}>
                    {t.items.map((it) => (
                      <span key={it} className="chip" style={{ '--chip': t.chip }}>{it}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* --------------------------------------------------------- contact */}
        <section className="contact" id="hi">
          <div className="big-bubble pop-in">
            <h2 className="display">say hi!</h2>
            <p>Whether it's an internship, a hackathon, or you just liked the bubbles, my inbox is open.</p>
            <div className="btn-row" style={{ justifyContent: 'center' }}>
              <a className="btn btn-pink" href={`mailto:${LINKS.email}`}>
                <Mail size={18} /> email me
              </a>
              <a className="btn" href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">
                <Linkedin size={18} /> linkedin
              </a>
              <a className="btn" href={LINKS.resume} target="_blank" rel="noopener noreferrer">
                <FileText size={18} /> resume
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer>made by faozia in toronto, {new Date().getFullYear()} · no bubbles were harmed (okay, some were)</footer>
    </>
  );
}

export default App;
