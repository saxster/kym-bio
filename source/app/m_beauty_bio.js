// Biology-specific visual art overrides registered through the shared m_beauty.js extension seam:
// Herbarium Copperplate & Cellular Stipple Edition (cover spores, 4 biology volume motifs, double-ring medals).
import App from './core.js';

const { rng, gauss, cssVar, fit, animateWhileVisible } = App.beauty.helpers;

function bioCover() {
  const host = document.querySelector('.cover');
  const canvas = host && host.querySelector('canvas.field');
  if (!canvas) return null;
  return animateWhileVisible(host, () => {
    const { ctx, w, h } = fit(canvas);
    const r = rng('cover-bio');
    const n = Math.round(Math.min(720, w * h / 1700));
    const pts = Array.from({ length: n }, (_, i) => ({
      x: r() * w, y: r() * h,
      s: .75 + r() * 1.45,
      a: .09 + r() * .20,
      ring: i % 19 === 0,
    }));
    const ink = cssVar(host, '--ink', '#182b24');
    const green = cssVar(host, '--green', '#1e5e45');
    return {
      draw(t, dt) {
        const k = dt ? Math.sqrt(dt / 16) * .28 : 0;
        ctx.clearRect(0, 0, w, h);
        for (const p of pts) {
          if (k) {
            p.x += gauss(Math.random) * k * (1.5 - p.s * .45);
            p.y += gauss(Math.random) * k * (1.5 - p.s * .45);
            if (p.x < 0) p.x += w; else if (p.x > w) p.x -= w;
            if (p.y < 0) p.y += h; else if (p.y > h) p.y -= h;
          }
          ctx.globalAlpha = p.a;
          if (p.ring) {
            ctx.strokeStyle = green;
            ctx.lineWidth = 1;
            ctx.beginPath(); ctx.arc(p.x, p.y, p.s * 2.2, 0, 6.2832); ctx.stroke();
          }
          ctx.fillStyle = ink;
          ctx.beginPath(); ctx.arc(p.x, p.y, p.s, 0, 6.2832); ctx.fill();
        }
        ctx.globalAlpha = 1;
      },
    };
  });
}

const BIO_MOTIFS = {
  // Volume I (The Scene of the Crime & The Nanotech City):
  // A living cluster of eukaryotic cells with stippled double membranes, dark nucleoli, and
  // cytoplasmic vesicles streaming along internal tracks around each nucleus.
  cloud(ctx, w, h, col, r) {
    const cx = w * .52, cy = h * .50, S = Math.min(w, h) * .42;
    const cells = [
      { x: cx - S * .36, y: cy - S * .22, rx: S * .42, ry: S * .34, rot: -0.22 },
      { x: cx + S * .32, y: cy - S * .16, rx: S * .38, ry: S * .31, rot: 0.28 },
      { x: cx - S * .08, y: cy + S * .32, rx: S * .44, ry: S * .35, rot: 0.08 },
      { x: cx + S * .38, y: cy + S * .30, rx: S * .30, ry: S * .26, rot: -0.35 },
    ];
    const dots = [];
    const vesicles = [];
    cells.forEach((c, idx) => {
      const cs = Math.cos(c.rot), sn = Math.sin(c.rot);
      const pt = (u, v) => [c.x + u * cs - v * sn, c.y + u * sn + v * cs];
      for (let i = 0; i < 320; i++) {
        const th = (i / 320) * 6.2832;
        for (const scale of [0.96, 1.03]) {
          const [px, py] = pt(Math.cos(th) * c.rx * scale, Math.sin(th) * c.ry * scale);
          dots.push([px + gauss(r) * .55, py + gauss(r) * .55, 0.55]);
        }
      }
      const nR = Math.min(c.rx, c.ry) * 0.34;
      for (let i = 0; i < 220; i++) {
        const rr = Math.sqrt(r()) * nR, th = r() * 6.2832;
        const [px, py] = pt(Math.cos(th) * rr - c.rx * .12, Math.sin(th) * rr);
        dots.push([px, py, rr < nR * 0.38 ? 0.85 : 0.38]);
      }
      for (let k = 0; k < 5; k++) {
        vesicles.push({ c, cs, sn, phase: (idx * .19 + k * .2) % 1, speed: 0.00018 + k * 0.00003 });
      }
    });
    return (t, dt) => {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = col.ink;
      for (const [x, y, a] of dots) {
        ctx.globalAlpha = a * .42;
        ctx.fillRect(x, y, 1.25, 1.25);
      }
      ctx.fillStyle = col.vol;
      for (const v of vesicles) {
        if (dt) v.phase = (v.phase + dt * v.speed) % 1;
        const th = v.phase * 6.2832;
        const ux = Math.cos(th) * v.c.rx * 0.68, uy = Math.sin(th) * v.c.ry * 0.68;
        const px = v.c.x + ux * v.cs - uy * v.sn;
        const py = v.c.y + ux * v.sn + uy * v.cs;
        ctx.globalAlpha = 0.82;
        ctx.beginPath(); ctx.arc(px, py, 2.7, 0, 6.2832); ctx.fill();
      }
      ctx.globalAlpha = 1;
    };
  },

  // Volume II (Molecular Locks & The Energy Heist):
  // Golden-angle botanical phyllotaxis spiral (137.508°) capturing photons toward a central
  // 6-subunit F1 ATP Synthase rotor.
  balance(ctx, w, h, col, r) {
    const cx = w * .52, cy = h * .50, S = Math.min(w, h) * .44;
    const golden = Math.PI * (3 - Math.sqrt(5));
    const seeds = [];
    for (let i = 12; i < 240; i++) {
      const rad = Math.sqrt(i / 240) * S;
      const th = i * golden;
      const x = cx + Math.cos(th) * rad, y = cy + Math.sin(th) * rad;
      const fade = Math.max(0.15, 1 - (rad / S) * 0.65);
      for (let d = 0; d < 6; d++) {
        seeds.push([x + gauss(r) * 1.4, y + gauss(r) * 1.4, fade]);
      }
    }
    let rotorAngle = 0;
    return (t, dt) => {
      if (dt) rotorAngle = (rotorAngle + dt * 0.0008) % (Math.PI * 2);
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = col.ink;
      for (const [x, y, f] of seeds) {
        ctx.globalAlpha = f * .40;
        ctx.fillRect(x, y, 1.3, 1.3);
      }
      const rSub = S * 0.16;
      for (let k = 0; k < 6; k++) {
        const th = rotorAngle + (k * Math.PI) / 3;
        const sx = cx + Math.cos(th) * rSub, sy = cy + Math.sin(th) * rSub;
        ctx.globalAlpha = k % 2 === 0 ? 0.85 : 0.55;
        ctx.fillStyle = k % 2 === 0 ? col.vol : col.proton;
        ctx.beginPath(); ctx.arc(sx, sy, 6.2, 0, 6.2832); ctx.fill();
      }
      ctx.globalAlpha = 0.9;
      ctx.fillStyle = col.ink;
      ctx.beginPath(); ctx.arc(cx, cy, 4.2, 0, 6.2832); ctx.fill();
      ctx.globalAlpha = 1;
    };
  },

  // Volume III (The Human Orchestra):
  // Branching physiological bronchial / arterial tree (Murray's law bifurcation) with
  // rhythmic oxygen/action-potential pulses travelling from trunk to terminal alveoli.
  lattice(ctx, w, h, col, r) {
    const segs = [];
    const buildBranch = (x1, y1, len, angle, depth) => {
      if (depth <= 0 || len < 6) return;
      const x2 = x1 + Math.cos(angle) * len;
      const y2 = y1 + Math.sin(angle) * len;
      segs.push({ x1, y1, x2, y2, depth });
      const spread = 0.42 + (6 - depth) * 0.03;
      buildBranch(x2, y2, len * 0.74, angle - spread, depth - 1);
      buildBranch(x2, y2, len * 0.74, angle + spread, depth - 1);
    };
    const S = Math.min(w, h);
    buildBranch(w * .52, h * .84, S * .22, -Math.PI / 2, 6);
    const dots = [];
    const alveoli = [];
    for (const s of segs) {
      const steps = Math.max(8, Math.round(Math.hypot(s.x2 - s.x1, s.y2 - s.y1) * 1.4));
      for (let i = 0; i <= steps; i++) {
        const u = i / steps;
        const px = s.x1 + (s.x2 - s.x1) * u, py = s.y1 + (s.y2 - s.y1) * u;
        const spread = s.depth * 0.45;
        dots.push([px + gauss(r) * spread, py + gauss(r) * spread, 0.32 + s.depth * 0.08]);
      }
      if (s.depth === 1) alveoli.push([s.x2, s.y2]);
    }
    let pulse = 0;
    return (t, dt) => {
      if (dt) pulse = (pulse + dt / 2400) % 1;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = col.ink;
      for (const [x, y, a] of dots) {
        ctx.globalAlpha = a * .45;
        ctx.fillRect(x, y, 1.2, 1.2);
      }
      ctx.fillStyle = col.vol;
      for (const [ax, ay] of alveoli) {
        ctx.globalAlpha = 0.48;
        ctx.beginPath(); ctx.arc(ax, ay, 3.4, 0, 6.2832); ctx.fill();
      }
      const targetDepth = 6 - pulse * 5.5;
      ctx.fillStyle = col.proton;
      for (const s of segs) {
        const dist = Math.abs(s.depth - targetDepth);
        if (dist < 0.85) {
          const frac = 1 - (targetDepth - Math.floor(targetDepth));
          const px = s.x1 + (s.x2 - s.x1) * frac, py = s.y1 + (s.y2 - s.y1) * frac;
          ctx.globalAlpha = (1 - dist / 0.85) * 0.85;
          ctx.beginPath(); ctx.arc(px, py, 2.8, 0, 6.2832); ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    };
  },

  // Volume IV (The Master Code & The Four-Billion-Year Case File):
  // Antiparallel B-DNA double helix with 10 base pairs per turn, major/minor groove spacing,
  // and complementary hydrogen-bonded rungs rotating gently in 3D projection.
  field(ctx, w, h, col, r) {
    const cx = w * .52, topY = h * .10, spanY = h * .80;
    const radius = Math.min(w, h) * .18;
    const bgDots = [];
    for (let i = 0; i < 600; i++) {
      const u = i / 600;
      const y = topY + u * spanY;
      const th = u * Math.PI * 3.6;
      for (const offset of [0, 2.55]) {
        const x = cx + Math.sin(th + offset) * radius;
        bgDots.push([x + gauss(r) * 1.1, y + gauss(r) * 1.1, 0.42]);
      }
    }
    let phase = 0;
    return (t, dt) => {
      if (dt) phase = (phase + dt * 0.0009) % (Math.PI * 2);
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = col.ink;
      for (const [x, y, a] of bgDots) {
        ctx.globalAlpha = a * .32;
        ctx.fillRect(x, y, 1.15, 1.15);
      }
      const rungs = 22;
      for (let i = 0; i <= rungs; i++) {
        const u = i / rungs;
        const y = topY + u * spanY;
        const th = u * Math.PI * 3.4 + phase;
        const x1 = cx + Math.sin(th) * radius;
        const x2 = cx + Math.sin(th + 2.55) * radius;
        const z1 = Math.cos(th);
        ctx.strokeStyle = i % 2 === 0 ? col.vol : col.proton;
        ctx.globalAlpha = 0.45;
        ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(x1, y); ctx.lineTo(x2, y); ctx.stroke();
        ctx.fillStyle = col.ink;
        ctx.globalAlpha = 0.55 + 0.35 * (z1 * 0.5 + 0.5);
        ctx.beginPath(); ctx.arc(x1, y, 2.8, 0, 6.2832); ctx.fill();
        ctx.fillStyle = col.vol;
        ctx.beginPath(); ctx.arc(x2, y, 2.8, 0, 6.2832); ctx.fill();
      }
      ctx.globalAlpha = 1;
    };
  },
};

function bioMedal(el) {
  const canvas = el.querySelector('canvas');
  if (!canvas) return;
  const { ctx, w, h } = fit(canvas);
  if (w < 4) return;
  const seed = el.dataset.seed || 'x';
  const r = rng(seed);
  const host = el.closest('[data-vol], .story, .cast-page') || el;
  const col = cssVar(el, '--vol', cssVar(host, '--vol', '#1e5e45'));
  const ink = cssVar(el, '--ink', '#182b24');
  const cx = w / 2, cy = h / 2, R = Math.min(w, h) / 2 - 1.5;
  const lx = -0.55, ly = -0.65;
  const n = Math.round(R * R * 1.25);
  ctx.clearRect(0, 0, w, h);

  ctx.strokeStyle = col;
  ctx.globalAlpha = 0.65;
  ctx.lineWidth = 1.25;
  ctx.beginPath(); ctx.arc(cx, cy, R, 0, 6.2832); ctx.stroke();
  ctx.globalAlpha = 0.30;
  ctx.lineWidth = 0.8;
  ctx.beginPath(); ctx.arc(cx, cy, R - 3, 0, 6.2832); ctx.stroke();

  ctx.fillStyle = col;
  for (let i = 0; i < n; i++) {
    const rr = Math.sqrt(r()) * (R - 3.5), th = r() * 6.2832;
    const x = Math.cos(th) * rr, y = Math.sin(th) * rr;
    const shade = .48 - (x * lx + y * ly) / R * .42 + (rr / R) * .18;
    if (r() > shade * 1.05) continue;
    ctx.globalAlpha = .30 + shade * .50;
    ctx.beginPath(); ctx.arc(cx + x, cy + y, .6 + shade * .3, 0, 6.2832); ctx.fill();
  }

  ctx.strokeStyle = ink;
  ctx.globalAlpha = 0.35;
  ctx.lineWidth = 1.1;
  for (let k = 0; k < 4; k++) {
    const th = (k * Math.PI) / 2;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(th) * (R - 4.5), cy + Math.sin(th) * (R - 4.5));
    ctx.lineTo(cx + Math.cos(th) * R, cy + Math.sin(th) * R);
    ctx.stroke();
  }

  ctx.globalAlpha = 1;
  el.classList.add('drawn');
}

App.beauty.register({
  cover: bioCover,
  motifs: BIO_MOTIFS,
  medal: bioMedal,
  palette: { vol: '#1e5e45', ink: '#182b24', proton: '#b8432f' },
});
