import React, { useEffect, useRef, useState, useCallback } from 'react';

// ---------------------------------------------------------------------------
// SHIP IT: a tiny runner about my fall at TD.
// Get a release from commit to production without hitting anything.
// ---------------------------------------------------------------------------

export const STAGES = [
  { key: 'commit', label: 'Commit', note: 'PR gets reviewed', hazards: ['merge conflict', 'nit:'] },
  { key: 'build', label: 'Build', note: 'Maven + tests', hazards: ['flaky test', 'dep clash'] },
  { key: 'scan', label: 'Veracode', note: 'SAST / SCA scan', hazards: ['CVE', 'CVE-high', 'transitive dep'] },
  { key: 'deploy', label: 'Deploy', note: 'GitHub Actions', hazards: ['infra drift', 'timeout'] },
  { key: 'watch', label: 'Dynatrace', note: 'prod looks healthy', hazards: ['latency spike', '500'] },
];

const STAGE_LEN = 1100; // px of distance per stage
const GOAL = STAGE_LEN * STAGES.length;
const GRAVITY = 2300;
const JUMP_V = 780;
const PLAYER = 30;

const C = {
  paper: '#ebe4d6',
  ink: '#1b1a1f',
  pink: '#ff48b0',
  blue: '#0078bf',
  yellow: '#ffe14d',
};

const rand = (a, b) => Math.random() * (b - a) + a;

function freshState() {
  return {
    mode: 'idle',
    y: 0, // height above ground (positive = up)
    vy: 0,
    dist: 0,
    speed: 320,
    obstacles: [],
    nextAt: 520,
    confetti: [],
    hitBy: null,
    hitStage: 0,
  };
}

export default function ShipIt() {
  const canvasRef = useRef(null);
  const stageRef = useRef(null);
  const S = useRef(freshState());
  const visible = useRef(false);
  const [ui, setUi] = useState({ mode: 'idle', stage: 0, pct: 0, hitBy: null, hitStage: 0 });
  const [shipped, setShipped] = useState(() => {
    try {
      return Number(localStorage.getItem('shipit-shipped') || 0);
    } catch (e) {
      return 0;
    }
  });
  const [attempts, setAttempts] = useState(0);

  const action = useCallback(() => {
    const s = S.current;
    if (s.mode === 'run') {
      if (s.y <= 0.5) s.vy = JUMP_V;
      return;
    }
    const keepConfetti = s.confetti;
    S.current = freshState();
    S.current.mode = 'run';
    S.current.confetti = keepConfetti;
    setAttempts((n) => n + 1);
    setUi({ mode: 'run', stage: 0, pct: 0, hitBy: null, hitStage: 0 });
  }, []);

  // input
  useEffect(() => {
    const el = stageRef.current;
    const io = new IntersectionObserver(([e]) => (visible.current = e.intersectionRatio > 0.5), {
      threshold: [0, 0.5, 1],
    });
    io.observe(el);
    const onKey = (e) => {
      if (e.code !== 'Space' && e.code !== 'ArrowUp') return;
      const tag = (document.activeElement && document.activeElement.tagName) || '';
      if (['INPUT', 'TEXTAREA', 'BUTTON', 'A'].includes(tag) && document.activeElement !== el) return;
      if (!visible.current && document.activeElement !== el) return;
      e.preventDefault();
      action();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      io.disconnect();
      window.removeEventListener('keydown', onKey);
    };
  }, [action]);

  // game loop
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let W = 0;
    let H = 0;
    let raf;
    let last = performance.now();
    let lastUi = 0;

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

    const spawn = (s) => {
      const stageIdx = Math.min(STAGES.length - 1, Math.floor(s.dist / STAGE_LEN));
      const stage = STAGES[stageIdx];
      const label = stage.hazards[Math.floor(Math.random() * stage.hazards.length)];
      ctx.font = '600 11px "IBM Plex Mono", monospace';
      const w = Math.max(34, ctx.measureText(label).width + 16);
      const h = Math.round(rand(24, 46));
      const fills = [C.pink, C.blue, C.yellow];
      s.obstacles.push({ x: W + 20, w, h, label, stageIdx, fill: fills[Math.floor(Math.random() * 3)] });
      s.nextAt = s.dist + rand(430, 720) * (s.speed / 320);
    };

    const burst = (s) => {
      for (let i = 0; i < 90; i++) {
        s.confetti.push({
          x: W / 2 + rand(-40, 40),
          y: H / 2,
          vx: rand(-420, 420),
          vy: rand(-620, -120),
          size: rand(4, 9),
          rot: rand(0, Math.PI),
          vr: rand(-8, 8),
          color: [C.pink, C.blue, C.yellow][i % 3],
          life: rand(1.4, 2.4),
        });
      }
    };

    const step = (now) => {
      const dt = Math.min(0.033, (now - last) / 1000);
      last = now;
      const s = S.current;
      const ground = H - 44;
      const px = Math.max(48, W * 0.09);

      if (s.mode === 'run') {
        s.speed = Math.min(600, s.speed + 14 * dt);
        const dx = s.speed * dt;
        s.dist += dx;
        s.vy -= GRAVITY * dt;
        s.y = Math.max(0, s.y + s.vy * dt);
        if (s.y === 0 && s.vy < 0) s.vy = 0;

        if (s.dist >= s.nextAt && s.dist < GOAL - 300) spawn(s);
        s.obstacles.forEach((o) => (o.x -= dx));
        s.obstacles = s.obstacles.filter((o) => o.x + o.w > -10);

        // collision (a little forgiving)
        const pTop = ground - s.y - PLAYER;
        for (const o of s.obstacles) {
          const inset = 5;
          if (
            px + PLAYER - inset > o.x &&
            px + inset < o.x + o.w &&
            pTop + PLAYER - inset > ground - o.h
          ) {
            s.mode = 'over';
            s.hitBy = o.label;
            s.hitStage = o.stageIdx;
            break;
          }
        }

        if (s.dist >= GOAL) {
          s.mode = 'won';
          burst(s);
          setShipped((n) => {
            const v = n + 1;
            try {
              localStorage.setItem('shipit-shipped', String(v));
            } catch (e) {}
            return v;
          });
        }
      }

      // confetti
      s.confetti.forEach((c) => {
        c.vy += 900 * dt;
        c.x += c.vx * dt;
        c.y += c.vy * dt;
        c.rot += c.vr * dt;
        c.life -= dt;
      });
      s.confetti = s.confetti.filter((c) => c.life > 0 && c.y < H + 20);

      // ---- draw
      ctx.clearRect(0, 0, W, H);

      // stage gates
      ctx.font = '500 10px "IBM Plex Mono", monospace';
      for (let i = 1; i <= STAGES.length; i++) {
        const gx = px + (i * STAGE_LEN - s.dist);
        if (gx < -60 || gx > W + 60) continue;
        ctx.strokeStyle = 'rgba(27,26,31,0.35)';
        ctx.setLineDash([4, 5]);
        ctx.beginPath();
        ctx.moveTo(gx, 16);
        ctx.lineTo(gx, ground);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = C.ink;
        const txt = i === STAGES.length ? 'PROD ✓' : `${STAGES[i - 1].label.toUpperCase()} ✓`;
        ctx.fillText(txt, gx + 6, 26);
      }

      // ground
      ctx.strokeStyle = C.ink;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(0, ground + 0.5);
      ctx.lineTo(W, ground + 0.5);
      ctx.stroke();
      ctx.fillStyle = 'rgba(27,26,31,0.4)';
      const off = s.dist % 28;
      for (let x = -off; x < W; x += 28) ctx.fillRect(x, ground + 10, 10, 1.5);
      const off2 = (s.dist * 0.6) % 46;
      for (let x = -off2; x < W; x += 46) ctx.fillRect(x + 12, ground + 22, 4, 1.5);

      // obstacles
      s.obstacles.forEach((o) => {
        const top = ground - o.h;
        ctx.fillStyle = o.fill;
        ctx.fillRect(o.x, top, o.w, o.h);
        ctx.strokeStyle = C.ink;
        ctx.lineWidth = 1.5;
        ctx.strokeRect(o.x + 0.75, top + 0.75, o.w - 1.5, o.h - 1.5);
        ctx.fillStyle = o.fill === C.blue ? C.paper : C.ink;
        ctx.font = '600 11px "IBM Plex Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText(o.label, o.x + o.w / 2, top + Math.min(o.h - 8, 16));
        ctx.textAlign = 'left';
      });

      // player: a release, printed in two slightly misaligned inks
      const pTop = ground - s.y - PLAYER;
      const tilt = s.y > 0 ? Math.min(0.5, s.y / 300) * -1 : 0;
      ctx.save();
      ctx.translate(px + PLAYER / 2, pTop + PLAYER / 2);
      ctx.rotate(tilt);
      ctx.fillStyle = C.blue;
      ctx.fillRect(-PLAYER / 2 + 3, -PLAYER / 2 + 3, PLAYER, PLAYER);
      ctx.fillStyle = C.pink;
      ctx.fillRect(-PLAYER / 2, -PLAYER / 2, PLAYER, PLAYER);
      ctx.strokeStyle = C.ink;
      ctx.lineWidth = 1.5;
      ctx.strokeRect(-PLAYER / 2 + 0.75, -PLAYER / 2 + 0.75, PLAYER - 1.5, PLAYER - 1.5);
      ctx.fillStyle = C.ink;
      ctx.font = '600 9px "IBM Plex Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('v1.6', 0, 3);
      ctx.textAlign = 'left';
      ctx.restore();

      // confetti
      s.confetti.forEach((c) => {
        ctx.save();
        ctx.translate(c.x, c.y);
        ctx.rotate(c.rot);
        ctx.globalAlpha = Math.min(1, c.life);
        ctx.fillStyle = c.color;
        ctx.fillRect(-c.size / 2, -c.size / 2, c.size, c.size * 0.6);
        ctx.restore();
      });
      ctx.globalAlpha = 1;

      // UI sync (~12fps is plenty)
      if (now - lastUi > 80 || s.mode !== 'run') {
        lastUi = now;
        const stage = Math.min(STAGES.length - 1, Math.floor(s.dist / STAGE_LEN));
        setUi((prev) => {
          const next = {
            mode: s.mode,
            stage: s.mode === 'won' ? STAGES.length : stage,
            pct: Math.min(1, s.dist / GOAL),
            hitBy: s.hitBy,
            hitStage: s.hitStage,
          };
          if (
            prev.mode === next.mode &&
            prev.stage === next.stage &&
            Math.abs(prev.pct - next.pct) < 0.004 &&
            prev.hitBy === next.hitBy
          ) {
            return prev;
          }
          return next;
        });
      }

      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, []);

  const stageFill = (i) => {
    const local = ui.pct * STAGES.length - i;
    return Math.max(0, Math.min(1, local));
  };

  return (
    <div className="game">
      <div className="game-bar mono">
        <span>ship_it.exe</span>
        <span className="score">
          releases shipped: <b>{shipped}</b>
          {attempts > 0 && <> &nbsp;·&nbsp; attempts: {attempts}</>}
        </span>
      </div>

      <div
        className="game-stage"
        ref={stageRef}
        tabIndex={0}
        role="button"
        aria-label="Ship It mini game. Press space or tap to jump."
        onPointerDown={(e) => {
          e.preventDefault();
          stageRef.current.focus({ preventScroll: true });
          action();
        }}
      >
        <canvas ref={canvasRef} />

        {ui.mode !== 'run' && (
          <div className="game-overlay">
            {ui.mode === 'idle' && (
              <>
                <div className="big">
                  ship <i>it.</i>
                </div>
                <p style={{ margin: 0, maxWidth: '38ch' }}>
                  Get my release from commit to prod. Jump over merge conflicts, flaky tests and CVEs.
                </p>
                <span className="mono">space / ↑ / tap to start</span>
              </>
            )}
            {ui.mode === 'over' && (
              <>
                <div className="big">
                  build <i>failed.</i>
                </div>
                <p style={{ margin: 0 }}>
                  Blocked by <b>{ui.hitBy}</b> during {STAGES[ui.hitStage].label}. Happens to the best of us.
                </p>
                <span className="mono">tap or space to retry</span>
              </>
            )}
            {ui.mode === 'won' && (
              <>
                <div className="big">
                  shipped to <i>prod.</i>
                </div>
                <p style={{ margin: 0, maxWidth: '40ch' }}>
                  That's one. I did six of these for real on TD's fraud detection platform this fall.
                </p>
                <span className="mono">tap to ship another</span>
              </>
            )}
          </div>
        )}
      </div>

      <div className="pipeline mono" aria-hidden="true">
        {STAGES.map((st, i) => (
          <div key={st.key} className={ui.stage > i ? 'done' : ''}>
            <i className="fill" style={{ transform: `scaleX(${stageFill(i)})` }} />
            <span>{st.label}</span>
            <small>{st.note}</small>
          </div>
        ))}
      </div>
    </div>
  );
}
