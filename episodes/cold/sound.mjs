export default function ({ T, M, L, SR, TAU, nz, put, lp, wind, whoosh, crash, boing }) {
  const E = T.dur, hum = (a, b, f, v) => put(a, b - a, v, t => (Math.sin(TAU * f * t) + .5 * Math.sin(TAU * f * 2.01 * t) + .25 * Math.sin(TAU * f * 3 * t)) * (.8 + .2 * Math.sin(t * 2.3)) * Math.min(1, t * 5));
  const thump = (at, v, f = 70) => put(at, .35, v, (t, st) => Math.sin(TAU * f * t) * Math.exp(-t * 15) + lp(st, 'a', nz(), .1) * 2 * Math.exp(-t * 22));
  const tick = (at, v, f = 2400) => put(at, .05, v, (t, st) => { const x = nz(); return (x - lp(st, 'a', x, .4)) * Math.exp(-t * 130) + Math.sin(TAU * f * t) * Math.exp(-t * 110) * .5; });
  const bell = (at, v, f) => put(at, 1.1, v, t => (Math.sin(TAU * f * t) + .5 * Math.sin(TAU * f * 2.76 * t) * Math.exp(-t * 5)) * Math.exp(-t * 4.5));
  const slide = (at, d, v, f0, f1) => put(at, d, v, (t, st) => { st.p = (st.p || 0) + TAU * (f0 + (f1 - f0) * t / d) / SR; return Math.sin(st.p) * Math.sin(Math.min(1, t / d) * Math.PI); });
  const blub = (at, v, f) => put(at, .13, v, (t, st) => { st.p = (st.p || 0) + TAU * (f + f * 5 * t) / SR; return Math.sin(st.p) * Math.sin(t / .13 * Math.PI); });
  const teeth = (a, b, v) => { for (let t = a; t < b; t += .075) tick(t, v * (.7 + .3 * Math.sin(t * 40)), 1700); };
  put(0, E, .1, (t, st) => lp(st, 'a', nz(), .02) * 4);
  // freezer: compressor hum, peas, teeth
  hum(0, M.ant, 100, .07); for (let i = 0; i < 34; i++) tick(.05 + i * .045 + (i * 7 % 5) * .02, .16, 900 + i * 370 % 900); teeth(1.3, M.ant, .13); thump(.12, .5, 95);
  // antarctica: wind, waddle, creak, tok
  wind(M.ant, M.titan, t => 17 + 5 * Math.sin(t * 1.7), false, .75); whoosh(M.ant, .5); for (let t = M.peng, i = 0; t < M.topple; t += .24, i++) put(t, .12, .3, (x, st) => lp(st, 'a', nz(), .3) * Math.exp(-x * 28) * 2, -.4 + i * .06); slide(M.wave + .1, .4, .1, 420, 260); put(M.topple - .1, .45, .14, (t, st) => { st.p = (st.p || 0) + TAU * (90 + 60 * t) / SR; return Math.tanh(6 * Math.sin(st.p)) * Math.sin(t / .45 * Math.PI); }); thump(M.tok, 1, 110); put(M.tok, .2, .5, t => Math.sin(TAU * 640 * t) * Math.exp(-t * 40)); 
  // titan: thick low wind, flaps, splash
  wind(M.titan, M.moon, () => 14, true, .4); whoosh(M.titan, .5); for (let t = M.titan + .25; t < M.stall + .1; t += .57) whoosh(t, .45); slide(M.stall + .1, M.splash - M.stall - .1, .16, 900, 260);
  put(M.splash, 1, .85, (t, st) => lp(st, 'a', nz(), .3 * Math.exp(-t * 4) + .03) * 2.2 * Math.exp(-t * 4.5)); thump(M.splash, .8, 60); for (let i = 0; i < 6; i++) blub(M.splash + .25 + i * .1, .2, 260 + i * 60 % 200);
  // moon: silence, lamp buzz, clicks
  hum(M.moon, M.dark, 120, .035); hum(M.moon, M.helium, 41, .1); for (let i = 0; i < 3; i++) { tick(M.click + i * .42, .5, 1500); put(M.dark - .75 + i * .23, .08, .14, t => Math.tanh(4 * Math.sin(TAU * 120 * t))); } slide(M.dark, .5, .16, 520, 90); for (let i = 0; i < 2; i++) blub(M.dark + .45 + i * .3, .12, 700);
  // helium lab
  hum(M.helium, M.neb, 60, .06); whoosh(M.helium, .5); for (let t = M.helium + .5, i = 0; t < M.hat; t += .16, i++) blub(t, .17, 280 + (i * 97 % 260)); boing(M.hat, .35, 260); put(M.helium, M.neb - M.helium, .05, (t, st) => { const x = nz(); return x - lp(st, 'a', x, .3); });
  // nebula: shimmering chord, boomerang flying in a circle, bonk
  for (const [f, v] of [[110, .07], [164.8, .05], [220.6, .04], [329.6, .025]]) put(M.neb, M.rec - M.neb, v, t => Math.sin(TAU * f * t) * (.6 + .4 * Math.sin(t * 1.4 + f)) * Math.min(1, t * 3)); whoosh(M.throw, .8); for (let t = M.throw + .15; t < M.bonk; t += .16) { const u = (t - M.throw) / (M.bonk - M.throw); put(t, .12, .06 + .3 * Math.abs(u - .5) * 2, (x, st) => lp(st, 'a', nz(), .12) * 2.4 * Math.sin(x / .12 * Math.PI), Math.sin(u * TAU) * .6); } put(M.bonk, .3, .9, t => (Math.sin(TAU * 720 * t) + .6 * Math.sin(TAU * 1130 * t)) * Math.exp(-t * 26)); thump(M.bonk, .8, 120); for (let i = 0; i < 4; i++) bell(M.bonk + .2 + i * .13, .05, 1500 + i * 210);
  // the record: fanfare bells, ice cracks; hair dryer; drips
  [523, 659, 784, 1047].forEach((f, i) => bell(M.rec + .1 + i * .12, .13, f)); hum(M.rec, M.dryer, 55, .06); for (let i = 0; i < 9; i++) tick(M.rec + 1 + i * .37, .16, 3100 + i * 200);
  whoosh(M.dryer, .7); wind(M.dryer + .1, M.puddle + .6, t => 30 * Math.min(1, (t - M.dryer) * 2), false, .55); put(M.dryer + .1, M.puddle + .6 - M.dryer, .09, (t, st) => { st.p = (st.p || 0) + TAU * (90 + 150 * Math.min(1, t * 2)) / SR; return Math.tanh(2 * Math.sin(st.p)); });
  for (let t = M.dryer + .5, i = 0; t < E - .3; t += .17, i++) blub(t, .11, 500 + i * 173 % 500); for (let i = 0; i < 5; i++) tick(M.free - .4 + i * .09, .35, 2600); thump(M.free, .6, 90); slide(L.melt.at + .1, 1.4, .12, 700, 170); boing(M.puddle + .1, .3, 150); put(M.puddle, .4, .4, (t, st) => lp(st, 'a', nz(), .12) * 2 * Math.exp(-t * 11));
}
