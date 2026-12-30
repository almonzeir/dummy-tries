export default function ({ T, M, L, SR, TAU, nz, put, lp, wind, whoosh, crash, boing }) {
  const E = T.dur, sin = Math.sin, exp = Math.exp;
  const thump = (at, v, f = 70) => put(at, .3, v, (t, st) => sin(TAU * f * t) * exp(-t * 16) + lp(st, 'a', nz(), .1) * 2 * exp(-t * 24));
  const slide = (at, d, v, f0, f1, wob = 0) => put(at, d, v, (t, st) => { st.p = (st.p || 0) + TAU * (f0 * Math.pow(f1 / f0, t / d) + wob * sin(t * 80)) / SR; return Math.tanh(1.4 * sin(st.p)) * sin(Math.min(1, t / d) * Math.PI); });
  const blub = (at, v, f = 300, pan = 0) => put(at, .1, v, (t, st) => { st.p = (st.p || 0) + TAU * (f + 2600 * t) / SR; return sin(st.p) * exp(-t * 32); }, pan);
  const bell = (at, v, f, k = 5) => put(at, 1.2, v, t => (sin(TAU * f * t) + .3 * sin(TAU * f * 2.01 * t)) * exp(-t * k));
  put(0, E, .1, (t, st) => lp(st, 'a', nz(), .02) * 4); // room tone
  for (const k of ['ant', 'bed', 'blood', 'virus', 'atom']) { slide(M[k] - .3, .55, .22, 1500, 260); whoosh(M[k], .5); } // the shrinking sound
  // kitchen: the shrink, the purr, the swat
  for (let i = 0; i < 5; i++) slide(.05 + i * .28, .24, .28, 1100 - i * 150, 700 - i * 110, 30);
  put(.9, M.swat - .9, .5, (t, st) => { const p = .5 + .5 * sin(TAU * 23 * t); return lp(st, 'a', nz(), .05) * 5 * p * p * (.6 + .4 * sin(t * 2.6)); });
  slide(L.hook.end - .55, .5, .22, 620, 880, 14); // mrrp?
  thump(L.ten.at + .55, .5, 120); boing(L.ten.at + .57, .3, 260); whoosh(M.swat - .02, 1); crash(M.swat + .06, .35); slide(M.swat + .08, .5, .25, 700, 1900);
  // garden
  thump(M.ant + .12, .6, 90); const chirp = (at, v, f, pan) => { for (let i = 0; i < 3; i++) put(at + i * .11, .08, v, (t, st) => { st.p = (st.p || 0) + TAU * (f + 900 * sin(t * 40)) / SR; return sin(st.p) * sin(t / .08 * Math.PI); }, pan); };
  for (let t = M.ant + .3, i = 0; t < M.bed - .4; t += .9, i++) chirp(t, .07, 3100 + 400 * (i % 3), i % 2 ? .5 : -.5);
  for (let t = M.ant + .1, i = 0; t < M.bed - .1; t += .085, i++) put(t, .03, .13, (x, st) => { const n = nz(); return (n - lp(st, 'a', n, .4)) * exp(-x * 160); }, i % 2 ? .25 : -.25);
  for (const d of [0, .16]) bell(M.chef + .25 + d, .16, 2350, 12); // fork on knife
  // pillow
  put(M.bed, M.blood - M.bed, .1, (t, st) => (sin(TAU * 110 * t) + .6 * sin(TAU * 164.8 * t) + .5 * sin(TAU * 220 * t)) * (.6 + .4 * sin(t * 1.4)));
  put(M.bed + .5, 1.1, .3, (t, st) => { const x = lp(st, 'a', nz(), .1 + .1 * sin(t * 2.8)); return x * 2 * sin(t / 1.1 * Math.PI); }); // yawn
  [1046, 1318, 1568].forEach((f, i) => bell(M.bed + .3 + i * .16, .07, f)); boing(M.mite + .12, .5, 140); thump(M.mite + .12, .5); for (let i = 0; i < 6; i++) blub(M.mite + .7 + i * .09, .16, 500 + i * 40); slide(M.hug, .35, .2, 420, 260, 12);
  // blood: a heartbeat and bubbles
  for (let t = M.blood + .1; t < M.virus - .1; t += .8) for (const d of [0, .2]) put(t + d, .25, .75, x => sin(TAU * (56 - 40 * x) * x) * exp(-x * 14));
  put(M.blood, M.virus - M.blood, .3, (t, st) => lp(st, 'a', nz(), .03) * 4 * (.6 + .4 * sin(t * 7.8))); for (let i = 0; i < 16; i++) blub(M.blood + .2 + i * .33, .13, 230 + i * 71 % 260, (i % 3 - 1) * .5);
  for (const d of [0, .22]) put(M.guard + .15 + d, .16, .16, (t, st) => { st.p = (st.p || 0) + TAU * (2500 + 160 * sin(TAU * 38 * t)) / SR; return sin(st.p) * sin(t / .16 * Math.PI); }); thump(M.guard + .75, .5, 130); slide(M.virus - .42, .35, .3, 260, 90, 10);
  // virus: colour drains away, a wave of light passes, then paint
  put(M.virus, M.atom - M.virus, .12, (t, st) => sin(TAU * 73 * t) * (.7 + .3 * sin(t * 1.1)) + sin(TAU * 109.5 * t) * .5); slide(M.virus + .5, 1.1, .16, 900, 140, 6);
  put(L.virus.at + 1.2, 2.6, .1, t => (sin(TAU * 660 * t) + sin(TAU * 990 * t) * .6) * (.5 + .5 * sin(TAU * 5 * t)) * sin(t / 2.6 * Math.PI));
  put(M.paint + .3, 1.1, .8, (t, st) => { const x = lp(st, 'a', nz(), .12 + .06 * sin(t * 31)); return x * 2.2 * Math.min(1, t * 20) * exp(-t * 2.4); }); for (let i = 0; i < 9; i++) blub(M.paint + .4 + i * .13, .22, 180 + i * 37 % 160); boing(M.paint + 1.35, .25, 210);
  // atom
  put(M.atom, M.press - M.atom, .13, t => (sin(TAU * 196 * t) + .7 * sin(TAU * 293.7 * t + sin(t * 3)) + .4 * sin(TAU * 440 * t)) * (.6 + .4 * sin(t * 1.7)));
  for (let i = 0; i < 26; i++) bell(M.atom + .2 + i * .33, .045, [1760, 2349, 2637, 3136, 3520][i * 3 % 5], 7); bell(L.lost.at + .4, .14, 3136, 4); bell(L.lost.at + .52, .12, 4186, 4);
  put(M.press, .06, .9, (t, st) => (nz() * .5 + sin(TAU * 300 * t)) * exp(-t * 80)); slide(M.press + .05, .85, .5, 90, 2400); whoosh(M.space - .1, 1); crash(M.space, .45);
  // space
  put(M.space, E - M.space, .2, (t, st) => sin(TAU * 49 * t) * (.7 + .3 * sin(t)) + .5 * sin(TAU * 73.5 * t) + lp(st, 'a', nz(), .01) * 3); slide(M.space + .3, .7, .1, 500, 760, 9);
  thump(M.moon2, .9, 150); boing(M.moon2 + .01, .55, 200); thump(M.moon + .3, .9, 150); boing(M.moon + .31, .55, 230); for (let i = 0; i < 5; i++) bell(M.moon + .5 + i * .13, .07, 2093 + i % 2 * 400, 9);
}
