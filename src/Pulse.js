import React, { useEffect, useRef, useState, useCallback } from 'react';

// ---------------------------------------------------------------------------
// Keep the beat: tap along with a heartbeat on an ECG monitor.
// The rhythm speeds up and gets a little irregular as you go.
// ---------------------------------------------------------------------------

const BEATS = 24;
const LEAD_IN = 1.6; // seconds before the first beat reaches the line
const PX_PER_SEC = 260;
const PERFECT = 0.07;
const GOOD = 0.14;

const C = {
  bg: '#1f2a24',
  grid: 'rgba(244,241,234,0.06)',
  line: 'rgba(244,241,234,0.55)',
  pink: '#e8875f', // perfect: warm clay
  blue: '#9cc5a8', // good: soft sage
  yellow: '#e9d8a6', // target line
  paper: '#f4f1ea',
};

function makeSchedule() {
  const times = [];
  let t = LEAD_IN;
  for (let i = 0; i < BEATS; i++) {
    times.push(t);
    const bpm = 66 + (i / (BEATS - 1)) * 58; // 66 -> 124 bpm
    let gap = 60 / bpm;
    if (i > 9 && Math.random() < 0.3) gap *= Math.random() < 0.5 ? 0.8 : 1.25; // a few irregular beats
    t += gap;
  }
  return times.map((time) => ({ time, result: null }));
}

// one heartbeat (P, QRS, T) as a function of seconds from the R peak
function wave(dt) {
  const g = (mu, sigma, amp) => amp * Math.exp(-((dt - mu) ** 2) / (2 * sigma * sigma));
  return g(-0.17, 0.025, 0.12) + g(-0.03, 0.008, -0.12) + g(0, 0.011, 1) + g(0.035, 0.01, -0.25) + g(0.24, 0.045, 0.22);
}

export default function Pulse() {
  const canvasRef = useRef(null);
  const boxRef = useRef(null);
  const G = useRef({ mode: 'idle', start: 0, beats: [], flashes: [], next: 0 });
  const visible = useRef(false);
  const [ui, setUi] = useState({ mode: 'idle', bpm: 66, streak: 0, done: 0, score: 0 });
  const [best, setBest] = useState(() => {
    try {
      return Number(localStorage.getItem('pulse-best') || 0);
    } catch (e) {
      return 0;
    }
  });

  const finish = useCallback(() => {
    const g = G.current;
    g.mode = 'done';
    const pts = g.beats.reduce((s, b) => s + (b.result === 'perfect' ? 1 : b.result === 'good' ? 0.6 : 0), 0);
    const score = Math.round((pts / BEATS) * 100);
    setBest((prev) => {
      const v = Math.max(prev, score);
      try {
        localStorage.setItem('pulse-best', String(v));
      } catch (e) {}
      return v;
    });
    setUi((u) => ({ ...u, mode: 'done', score }));
  }, []);

  const tap = useCallback(() => {
    const g = G.current;
    if (g.mode !== 'run') {
      G.current = { mode: 'run', start: performance.now() / 1000, beats: makeSchedule(), flashes: [], next: 0, streak: 0 };
      setUi({ mode: 'run', bpm: 66, streak: 0, done: 0, score: 0 });
      return;
    }
    const now = performance.now() / 1000 - g.start;
    const b = g.beats[g.next];
    if (!b) return;
    const err = now - b.time;
    if (Math.abs(err) <= GOOD) {
      b.result = Math.abs(err) <= PERFECT ? 'perfect' : 'good';
      g.streak += 1;
      g.flashes.push({ at: now, text: b.result, early: err < 0 });
      g.next += 1;
    } else {
      // tapped with no beat nearby
      g.streak = 0;
      g.flashes.push({ at: now, text: err < 0 ? 'too early' : 'late', early: err < 0 });
    }
  }, []);

  useEffect(() => {
    const el = boxRef.current;
    const io = new IntersectionObserver(([e]) => (visible.current = e.intersectionRatio > 0.5), {
      threshold: [0, 0.5, 1],
    });
    io.observe(el);
    const onKey = (e) => {
      if (e.code !== 'Space') return;
      const a = document.activeElement;
      if (a && a !== el && ['INPUT', 'TEXTAREA', 'BUTTON', 'A'].includes(a.tagName)) return;
      if (!visible.current && a !== el) return;
      e.preventDefault();
      if (!e.repeat) tap();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      io.disconnect();
      window.removeEventListener('keydown', onKey);
    };
  }, [tap]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let W = 0;
    let H = 0;
    let raf;
    let lastUi = 0;
    const idleStart = performance.now() / 1000;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = canvas.clientWidth;
      H = canvas.clientHeight;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const draw = () => {
      const g = G.current;
      const wall = performance.now() / 1000;
      const targetX = Math.max(70, W * 0.22);
      const mid = H * 0.58;
      const amp = H * 0.38;

      let now;
      let beats;
      if (g.mode === 'run' || g.mode === 'done') {
        now = g.mode === 'run' ? wall - g.start : g.end || wall - g.start;
        beats = g.beats;
      } else {
        // idle: a calm 70 bpm demo rhythm
        now = wall - idleStart;
        const period = 60 / 70;
        const k = Math.floor(now / period);
        beats = [];
        for (let i = k - 6; i < k + 8; i++) beats.push({ time: i * period, result: null });
      }

      if (g.mode === 'run') {
        // misses: beats that slid past the window
        while (g.next < g.beats.length && now - g.beats[g.next].time > GOOD) {
          g.beats[g.next].result = 'miss';
          g.streak = 0;
          g.flashes.push({ at: now, text: 'missed', early: false });
          g.next += 1;
        }
        if (g.next >= g.beats.length && now > g.beats[g.beats.length - 1].time + 0.6) {
          g.end = now;
          finish();
        }
      }

      // background + monitor grid
      ctx.fillStyle = C.bg;
      ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = C.grid;
      ctx.lineWidth = 1;
      const off = (now * PX_PER_SEC) % 26;
      for (let x = -off; x < W; x += 26) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, H);
        ctx.stroke();
      }
      for (let y = 0; y < H; y += 26) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(W, y);
        ctx.stroke();
      }

      // target line
      ctx.strokeStyle = C.yellow;
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 6]);
      ctx.beginPath();
      ctx.moveTo(targetX, 14);
      ctx.lineTo(targetX, H - 14);
      ctx.stroke();
      ctx.setLineDash([]);

      // the trace: color each beat by how it was hit
      const colorFor = (b) =>
        b.result === 'perfect' ? C.pink : b.result === 'good' ? C.blue : b.result === 'miss' ? 'rgba(244,241,234,0.22)' : C.line;
      ctx.lineWidth = 2.2;
      ctx.lineJoin = 'round';
      let prevColor = null;
      for (let x = 0; x <= W; x += 2) {
        const t = now + (x - targetX) / PX_PER_SEC;
        let y = 0;
        let nearest = null;
        let nd = Infinity;
        for (const b of beats) {
          const d = t - b.time;
          if (d > -0.4 && d < 0.5) y += wave(d);
          if (Math.abs(d) < nd) {
            nd = Math.abs(d);
            nearest = b;
          }
        }
        const col = nearest && nd < 0.4 ? colorFor(nearest) : C.line;
        const py = mid - y * amp;
        if (col !== prevColor) {
          if (prevColor) ctx.stroke();
          ctx.strokeStyle = col;
          ctx.beginPath();
          ctx.moveTo(x, py);
          prevColor = col;
        } else {
          ctx.lineTo(x, py);
        }
      }
      ctx.stroke();

      // feedback words
      ctx.textAlign = 'center';
      ctx.font = 'italic 26px "Instrument Serif", Georgia, serif';
      g.flashes = (g.flashes || []).filter((f) => now - f.at < 0.7);
      g.flashes.forEach((f) => {
        const age = (now - f.at) / 0.7;
        ctx.globalAlpha = 1 - age;
        ctx.fillStyle = f.text === 'perfect' ? C.pink : f.text === 'good' ? C.blue : C.paper;
        ctx.fillText(f.text, targetX, 40 - age * 14);
      });
      ctx.globalAlpha = 1;
      ctx.textAlign = 'left';

      if (g.mode === 'run' && wall * 1000 - lastUi > 120) {
        lastUi = wall * 1000;
        const b = g.beats[Math.min(g.next, g.beats.length - 1)];
        const prev = g.beats[Math.max(0, Math.min(g.next, g.beats.length - 1) - 1)];
        const bpm = b && prev && b !== prev ? Math.round(60 / (b.time - prev.time)) : 66;
        setUi((u) =>
          u.mode === 'run' && u.bpm === bpm && u.streak === g.streak && u.done === g.next
            ? u
            : { ...u, mode: 'run', bpm, streak: g.streak, done: g.next }
        );
      }

      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, [finish]);

  const verdict =
    ui.score >= 90 ? 'Steady hands.' : ui.score >= 70 ? 'Nice rhythm.' : ui.score >= 45 ? 'Not bad.' : 'That was a rough shift.';

  return (
    <div className="pulse">
      <div className="pulse-bar mono">
        <span>
          <span className={`heart${ui.mode === 'run' ? ' beating' : ''}`} style={{ animationDuration: `${60 / ui.bpm}s` }}>
            ♥
          </span>{' '}
          {ui.mode === 'run' ? `${ui.bpm} bpm` : 'ready'}
        </span>
        <span>
          {ui.mode === 'run' ? `beat ${Math.min(ui.done + 1, BEATS)}/${BEATS} · streak ${ui.streak}` : `best ${best}%`}
        </span>
      </div>
      <div
        className="pulse-stage"
        ref={boxRef}
        tabIndex={0}
        role="button"
        aria-label="Heartbeat rhythm game. Press space or tap when each beat reaches the yellow line."
        onPointerDown={(e) => {
          e.preventDefault();
          boxRef.current.focus({ preventScroll: true });
          tap();
        }}
      >
        <canvas ref={canvasRef} />
        {ui.mode !== 'run' && (
          <div className="pulse-overlay">
            {ui.mode === 'idle' ? (
              <>
                <p className="serif pulse-title">Keep the beat</p>
                <p className="pulse-sub">Tap (or press space) each time a heartbeat crosses the yellow line. It speeds up, and it won't always be regular.</p>
                <span className="mono pulse-cta">tap to start</span>
              </>
            ) : (
              <>
                <p className="serif pulse-title">{ui.score}%</p>
                <p className="pulse-sub">{verdict} Best so far: {best}%.</p>
                <span className="mono pulse-cta">tap to go again</span>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
