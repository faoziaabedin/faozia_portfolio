import React, { useEffect, useRef, useState } from 'react';
import Pulse from './Pulse';

// ============================================================================
// CONTENT
// ============================================================================

const LINKS = {
  github: 'https://github.com/faoziaabedin',
  linkedin: 'https://linkedin.com/in/faozia-abedin',
  email: 'faoziaabedin2@gmail.com',
  resume: '/resume.pdf',
};

const EXPERIENCE = [
  {
    org: 'TD',
    when: 'Winter 2027',
    role: 'Software Engineering Intern',
    team: 'Team to be announced',
    color: 'var(--sage)',
    points: ["I'm returning to TD for the winter term. More here once I start."],
  },
  {
    org: 'TD',
    when: 'Fall 2026',
    role: 'Software Engineering Intern',
    team: 'Fraud Detection Platform',
    color: 'var(--clay)',
    points: [
      'Led production releases of a Java/Maven fraud-detection microservice, upgrading vulnerable direct and transitive dependencies while keeping the build stable and compatible with shared enterprise libraries.',
      'Took each release end to end: peer-reviewed GitHub pull requests, artifact publishing, infrastructure updates, and automated deployment through GitHub Actions CI/CD.',
      'Triaged security vulnerabilities across 4+ fraud detection services with Veracode SAST/SCA, traced CVEs to their root-cause dependencies, fixed the components we owned, and documented 50+ risk mitigations.',
      'Monitored releases in production with Dynatrace.',
    ],
    stack: ['Java', 'Maven', 'GitHub Actions', 'Veracode', 'Dynatrace'],
  },
  {
    org: 'TD',
    when: 'Summer 2026',
    role: 'Software Engineering Intern',
    team: 'Customer Identity & Access Management',
    color: 'var(--mist)',
    points: [
      'Built a QA reconciliation framework for 2,500+ PingAM authentication journeys, with deduplication and gap analysis, which replaced manual audits.',
      'Wrote a Postman Collection Generator that turns authentication graphs into runnable API test workflows, cutting setup time by 45%.',
      'Improved a machine learning Journey Translator agent with node classification and pattern detection, raising validation accuracy by 33% on complex multi-branch flows.',
    ],
    stack: ['PingAM', 'Postman', 'Python', 'ML'],
  },
  {
    org: 'Aview',
    when: 'Summer 2025',
    role: 'Front End Developer',
    team: 'Aview International',
    color: 'var(--sage)',
    points: [
      'Built a responsive, mobile-first web app with React 18, Next.js 14 and TypeScript for 1,000+ daily users.',
      'Designed a component library in Figma and built it in React and Tailwind, reducing UI inconsistencies by 40% and improving Lighthouse accessibility scores by 15%.',
      'Delivered 3 production features over 8-week Agile sprints.',
    ],
    stack: ['React', 'Next.js', 'TypeScript', 'Tailwind', 'Figma'],
  },
  {
    org: 'RBC',
    when: 'Winter 2025',
    role: "Let's SOLVE It Fellow",
    team: 'RBC Borealis AI',
    color: 'var(--clay)',
    points: [
      'Built an XGBoost model on 8,000+ clinical burn-care records to predict skin graft type, reaching R² = 0.806 with an 80% RMSE reduction over the baseline.',
      'Used SHAP to explain the model, and found and corrected a distribution shift that was biasing predictions for underrepresented graft types.',
    ],
    stack: ['Python', 'XGBoost', 'SHAP'],
  },
];

const LEADERSHIP = [
  { title: 'Vice President', org: 'Women+ in Tech Society', text: 'Built a mentor-matching system for 100+ participants and ran workshops on product architecture and system design.' },
  { title: 'VP of Sponsorship', org: 'Ignition Hacks', text: 'Raised $15,000+ from sponsors including Uber, Amazon and MLH.' },
];

const PROJECTS = [
  {
    name: 'MediCure',
    kind: 'Machine learning · Health',
    description: 'Predicts skin graft outcomes from 8,000+ burn-care records (R² = 0.806), with SHAP explanations so clinicians can see why the model made each call.',
    tech: ['Python', 'XGBoost', 'SHAP', 'scikit-learn'],
    link: 'https://github.com/Millicent-Song/MediCure',
    bg: 'var(--sage)',
  },
  {
    name: 'GridlockLondon',
    kind: 'Simulation',
    description: "Simulates 10,000+ vehicles across London's road network in real time using graph algorithms and multi-threaded rendering.",
    tech: ['C++', 'OpenGL', 'Multithreading'],
    link: 'https://github.com/faoziaabedin/GridlockLondon',
    bg: 'var(--clay)',
  },
  {
    name: 'CodeTrace',
    kind: 'VS Code extension',
    description: 'Records a coding session as a timeline of snapshots and uses GPT-4 to summarize what changed and why.',
    tech: ['TypeScript', 'Node.js', 'WebSocket'],
    link: 'https://github.com/faoziaabedin/CodeTrace',
    bg: 'var(--mist)',
  },
  {
    name: 'RecipeRemixer',
    kind: 'Web app',
    description: 'Adapts any recipe to your allergies and dietary needs, with substitutions and nutrition changes.',
    tech: ['Python', 'FastAPI', 'React', 'OpenAI'],
    link: 'https://github.com/faoziaabedin/RecipeRemixer',
    bg: 'var(--paper-2)',
  },
  {
    name: 'Credit Kickstart',
    kind: 'Product case study',
    description: 'A credit-building app concept for Gen Z, with user research, a PRD and a go-to-market plan.',
    tech: ['Product', 'User research', 'Figma'],
    link: 'https://drive.google.com/file/d/1TBmB6aespfrIJ8eJgBIpen3INV9Ql95H/view?usp=sharing',
    bg: 'var(--ink)',
  },
];

const AWARDS = [
  { big: '$7,000', text: 'TD Women in Data Analytics Award', year: '2025' },
  { big: 'Top 5', text: 'TD Innovation Challenge', year: '' },
  { big: '1st', text: 'ADA Mentorship Hackathon', year: '2024' },
  { big: 'Fellow', text: 'RBC Borealis AI', year: '2025' },
  { big: 'STEM/AI', text: 'Accenture Student Leadership Program', year: '2024' },
];

const SKILLS = [
  { label: 'Languages', items: 'Java, Python, TypeScript, JavaScript, C++, SQL, Go, Rust' },
  { label: 'Web', items: 'React, Next.js, Node.js, Express, Tailwind, PostgreSQL, MySQL' },
  { label: 'DevOps & security', items: 'Git, GitHub Actions, Maven, Docker, Veracode, Dynatrace, Vercel' },
  { label: 'ML & data', items: 'XGBoost, SHAP, Jupyter' },
  { label: 'Design & process', items: 'Figma, user research, Jira, Agile' },
];

// "A peek into my life" photo booth strips.
// To add photos: put them in public/life/ and list them in `photos`, e.g. '/life/hackathon-1.jpg'.
// A strip shows up to 3 photos; empty slots show a placeholder.
const LIFE = [
  { caption: 'Me!', note: 'Based in Toronto, senior at Western, headed for health tech.', photos: ['/faozia.jpg', '/faozia.jpg', '/faozia.jpg'], pos: ['50% 20%', '50% 45%', '50% 70%'], color: 'var(--clay)' },
  { caption: 'Hackathons', note: 'Organizing Ignition Hacks and competing whenever I can.', photos: [], color: 'var(--sage)' },
  { caption: 'Women+ in Tech', note: 'Mentorship, workshops and a lot of event planning.', photos: [], color: 'var(--mist)' },
  { caption: 'Add a hobby', note: 'Tell me what you love doing and I will put it here.', photos: [], color: 'var(--clay)' },
  { caption: 'Add a hobby', note: 'Tell me what you love doing and I will put it here.', photos: [], color: 'var(--sage)' },
];

const TICKER = ['Computer Science', 'Psychology', 'Health tech', 'TD', 'Western University', 'Women+ in Tech', 'Hackathons'];

// ============================================================================
// SCROLL EFFECTS
// ============================================================================

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

// Sets --p (0..1, how far an element has travelled through the viewport)
// on every [data-scroll] element, and handles the sideways project scroll.
function useScrollFx() {
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      document.querySelectorAll('[data-scroll]').forEach((el) => {
        const r = el.getBoundingClientRect();
        // "exit": 0 while the element sits at the top, 1 once it has scrolled away
        const p =
          el.dataset.scroll === 'exit' ? clamp(-(r.top - 57) / r.height) : clamp((vh - r.top) / (vh + r.height));
        el.style.setProperty('--p', p.toFixed(4));
      });

      const pin = document.querySelector('.h-pin');
      const track = document.querySelector('.h-track');
      if (pin && track) {
        if (window.innerWidth > 860) {
          const distance = Math.max(0, track.scrollWidth - window.innerWidth);
          pin.style.height = `${distance + vh}px`;
          const r = pin.getBoundingClientRect();
          const p = clamp(-r.top / Math.max(1, r.height - vh));
          track.style.transform = `translate3d(${-p * distance}px,0,0)`;
          pin.style.setProperty('--hp', p.toFixed(4));
        } else {
          pin.style.height = '';
          track.style.transform = '';
        }
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    // fonts change widths once they load
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);
}

// Marks .reveal elements with data-in (not a class, so React re-renders keep it) as they come into view
function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.setAttribute('data-in', '');
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

// Which experience entry is in the middle of the screen
function useActiveIndex(count) {
  const [active, setActive] = useState(0);
  const refs = useRef([]);
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number(e.target.dataset.index));
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    refs.current.slice(0, count).forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, [count]);
  return [active, refs];
}

// ============================================================================
// PAGE
// ============================================================================

function Strip({ s, i }) {
  const [flipped, setFlipped] = useState(false);
  const [flash, setFlash] = useState(0);
  const frames = [0, 1, 2].map((k) => s.photos[k]);
  return (
    <button
      className={`strip${flipped ? ' flipped' : ''}`}
      style={{ '--tilt': `${[-3, 2, -1.5, 3, -2][i % 5]}deg`, '--c': s.color }}
      onClick={() => {
        setFlash((n) => n + 1);
        setFlipped((f) => !f);
      }}
      aria-label={`${s.caption}. ${s.note}`}
    >
      <span className="strip-inner">
        <span className="strip-front">
          {frames.map((src, k) =>
            src ? (
              <img key={k} src={src} alt="" style={{ objectPosition: (s.pos && s.pos[k]) || 'center' }} />
            ) : (
              <span key={k} className="frame-empty mono">photo {k + 1}</span>
            )
          )}
          <span className="strip-cap serif">{s.caption}</span>
        </span>
        <span className="strip-back">
          <span className="serif">{s.caption}</span>
          <span>{s.note}</span>
          <span className="mono small">tap to flip back</span>
        </span>
      </span>
      {flash > 0 && <span key={flash} className="flash" />}
    </button>
  );
}

function App() {
  useScrollFx();
  useReveal();
  const [active, expRefs] = useActiveIndex(EXPERIENCE.length);
  const current = EXPERIENCE[active];

  return (
    <>
      <header className="masthead">
        <div className="wrap">
          <a href="#top" className="brand">Faozia Abedin</a>
          <nav className="mono">
            <a href="#experience" className="nav-wide">Experience</a>
            <a href="#projects">Projects</a>
            <a href="#game" className="nav-extra">Game</a>
            <a href="#life" className="nav-extra">Life</a>
            <a href="#contact" className="nav-extra">Contact</a>
            <a href={LINKS.resume} target="_blank" rel="noopener noreferrer">Resume</a>
          </nav>
        </div>
      </header>

      <main id="top">
        {/* ------------------------------------------------------------ hero */}
        <section className="hero" data-scroll="exit">
          <div className="wrap hero-row">
            <div className="hero-text">
              <span className="mono kicker">CS + Psychology · Western</span>
              <h1 className="serif hero-name">
                <span className="line">Hi, I'm</span>
                <span className="line">
                  <span className="riso" data-text="Faozia!">Faozia!</span>
                </span>
              </h1>
              <p className="lede">
                I'm a senior at Western University doing an Honours BSc in Computer Science with a minor in Psychology.
                I've been in tech since high school, and I've worked at big companies like TD as well as small startups.
              </p>
              <p className="lede">
                Next, I want to break into <em>health tech</em>. My community has given me so much, and I want to give
                back by helping fix a healthcare system that isn't working for a lot of people.
              </p>
              <div className="btns">
                <a className="btn btn-solid" href={`mailto:${LINKS.email}`}>Email me</a>
                <a className="btn" href={LINKS.resume} target="_blank" rel="noopener noreferrer">Resume</a>
                <a className="btn" href={LINKS.github} target="_blank" rel="noopener noreferrer">GitHub</a>
                <a className="btn" href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
              </div>
            </div>
            <figure className="photo" style={{ margin: 0 }}>
              <div className="photo-frame">
                <img src="/faozia.jpg" alt="Faozia Abedin" />
              </div>
              <span className="photo-tag">Headed for health tech</span>
            </figure>
          </div>
        </section>

        {/* --------------------------------------------------------- ticker */}
        <div className="ticker" data-scroll aria-hidden="true">
          <div className="ticker-row a">
            {[...TICKER, ...TICKER, ...TICKER].map((t, i) => (
              <span key={i}>
                {t}
                <i>✦</i>
              </span>
            ))}
          </div>
          <div className="ticker-row b">
            {[...TICKER, ...TICKER, ...TICKER].reverse().map((t, i) => (
              <span key={i}>
                {t}
                <i>✦</i>
              </span>
            ))}
          </div>
        </div>

        {/* ------------------------------------------------------ experience */}
        <section className="section" id="experience">
          <div className="wrap exp">
            <aside className="exp-side">
              <div className="exp-sticky">
                <span className="mono">Experience</span>
                <div className="exp-now" key={active}>
                  <span className="serif exp-org" style={{ color: current.color === 'var(--mist)' ? 'var(--sage)' : current.color }}>
                    {current.org}
                  </span>
                  <span className="mono">{current.when}</span>
                </div>
                <div className="exp-dots">
                  {EXPERIENCE.map((e, i) => (
                    <span key={i} className={i === active ? 'on' : ''} />
                  ))}
                </div>
              </div>
            </aside>

            <div className="exp-list">
              {EXPERIENCE.map((e, i) => (
                <article
                  key={e.when + e.org}
                  className={`exp-item reveal${i === active ? ' active' : ''}`}
                  data-index={i}
                  ref={(el) => (expRefs.current[i] = el)}
                >
                  <span className="mono exp-when">{e.when}</span>
                  <h3 className="serif">{e.role}</h3>
                  <p className="exp-team">
                    {e.org === 'TD' ? 'TD · ' : ''}
                    {e.team}
                  </p>
                  <ul>
                    {e.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                  {e.stack && (
                    <div className="pills">
                      {e.stack.map((s) => (
                        <span key={s} className="pill">{s}</span>
                      ))}
                    </div>
                  )}
                </article>
              ))}

              <div className="leadership reveal">
                <span className="mono">Leadership</span>
                {LEADERSHIP.map((l) => (
                  <div key={l.org}>
                    <h4 className="serif">{l.org}</h4>
                    <p className="mono small">{l.title}</p>
                    <p>{l.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* -------------------------------------------------------- projects */}
        <section className="h-pin" id="projects">
          <div className="h-sticky">
            <div className="wrap h-head">
              <span className="mono">Projects</span>
              <span className="mono h-hint">keep scrolling →</span>
            </div>
            <div className="h-track">
              <div className="h-intro">
                <h2 className="serif">Things I've built</h2>
                <p>Some for school, some for hackathons, some because I wanted them to exist.</p>
              </div>
              {PROJECTS.map((p, i) => (
                <a
                  key={p.name}
                  className="card"
                  href={p.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ '--bg': p.bg, '--i': i }}
                >
                  <div className="card-top">
                    <span className="mono">{String(i + 1).padStart(2, '0')}</span>
                    <span className="mono">{p.kind}</span>
                  </div>
                  <h3 className="serif">{p.name}</h3>
                  <p>{p.description}</p>
                  <div className="pills">
                    {p.tech.map((t) => (
                      <span key={t} className="pill">{t}</span>
                    ))}
                  </div>
                  <span className="card-link mono">View →</span>
                </a>
              ))}
            </div>
            <div className="h-progress">
              <span />
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------------ game */}
        <section className="section" id="game">
          <div className="wrap">
            <div className="game-head reveal">
              <span className="mono">A small game</span>
              <h2 className="serif">Keep the beat</h2>
              <p>
                Since health tech is where I'm headed, here's a little heart monitor to play with. Tap along with the
                heartbeat and see how steady you can keep it.
              </p>
            </div>
            <div className="reveal">
              <Pulse />
            </div>
          </div>
        </section>

        {/* ---------------------------------------------------------- awards */}
        <section className="section" id="awards">
          <div className="wrap">
            <span className="mono">Awards</span>
            <div className="awards">
              {AWARDS.map((a, i) => (
                <div key={a.text} className="award reveal" style={{ transitionDelay: `${i * 80}ms` }}>
                  <span className="serif award-big">{a.big}</span>
                  <p>
                    {a.text}
                    {a.year && <span className="mono"> {a.year}</span>}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---------------------------------------------------------- skills */}
        <section className="section" id="skills">
          <div className="wrap">
            <span className="mono">Skills</span>
            <dl className="skills">
              {SKILLS.map((s) => (
                <div key={s.label} className="reveal">
                  <dt className="serif">{s.label}</dt>
                  <dd>{s.items}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ------------------------------------------------------------ life */}
        <section className="section life" id="life" data-scroll>
          <div className="wrap">
            <div className="life-head reveal">
              <span className="mono">Photo booth</span>
              <h2 className="serif">
                A peek into <span className="riso" data-text="my life">my life</span>
              </h2>
              <p>The stuff I do when I'm not coding. Tap a strip to flip it over.</p>
            </div>
          </div>
          <div className="life-track">
            {LIFE.map((s, i) => (
              <Strip key={i} s={s} i={i} />
            ))}
          </div>
        </section>

        {/* --------------------------------------------------------- contact */}
        <section className="contact" id="contact" data-scroll>
          <div className="wrap">
            <span className="mono">Contact</span>
            <a className="hello serif" href={`mailto:${LINKS.email}`}>
              Say <span className="riso" data-text="hi!">hi!</span>
            </a>
            <p className="contact-note">
              I'd love to hear from you, especially if you're working on something in health tech.
            </p>
            <div className="contact-row">
              <div className="btns">
                <a className="btn btn-solid" href={`mailto:${LINKS.email}`}>{LINKS.email}</a>
                <a className="btn" href={LINKS.resume} target="_blank" rel="noopener noreferrer">Resume</a>
                <a className="btn" href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
                <a className="btn" href={LINKS.github} target="_blank" rel="noopener noreferrer">GitHub</a>
              </div>
              <span className="mono colophon">Toronto · © {new Date().getFullYear()} Faozia Abedin</span>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

export default App;
