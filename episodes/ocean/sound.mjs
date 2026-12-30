export default function ({ T, M, L, SR, TAU, nz, put, lp, whoosh, boing }) {
  put(0, T.dur, .5, (t, st) => { const x = lp(st, 'a', nz(), .012); return x * 5 * (.75 + .25 * Math.sin(t * .8)) + .1 * Math.sin(TAU * 48 * t) * (.6 + .4 * Math.sin(t * .5)); }); // the deep hum
  put(0, .9, .6, (t, st) => { const x = lp(st, 'a', nz(), .5 * Math.exp(-t * 6) + .02); return x * 1.8 * Math.exp(-t * 3.5); }); // splash
  const blub = (at, v, f = 300, pan = 0) => put(at, .1, v, (t, st) => { st.p = (st.p || 0) + TAU * (f + 2600 * t) / SR; return Math.sin(st.p) * Math.exp(-t * 32); }, pan);
  for (let i = 0; i < 34; i++) blub(.2 + i * .23 + (i * 17 % 7) * .03, .17 - i * .0025, 240 + i * 53 % 300, (i % 3 - 1) * .4);
  const ping = (at, v = .3) => put(at, 1.6, v, t => (Math.sin(TAU * 880 * t) + .35 * Math.sin(TAU * 1322 * t)) * Math.exp(-t * 3.2)); // sonar at every milestone
  for (const k of ['dive', 'dark', 'titanic', 'fish', 'bottom']) { ping(M[k] + .02); whoosh(M[k], .35); }
  put(L.ten.at + 1.2, .9, .16, (t, st) => { st.p = (st.p || 0) + TAU * (700 + 260 * Math.sin(t * 9) - 250 * t) / SR; return Math.sin(st.p) * Math.sin(Math.min(1, t / .9) * Math.PI) * (.6 + .4 * Math.sin(t * 90)); }); // rubber squeak
  for (let t = M.light + .1; t < M.teeth; t += .82) for (const d of [0, .2]) put(t + d, .22, .5, x => Math.sin(TAU * (52 - 40 * x) * x) * Math.exp(-x * 15)); // heartbeat
  [1568, 2093, 2637].forEach((f, i) => put(L.light.at + .1 + i * .1, .8, .1, t => Math.sin(TAU * f * t) * Math.exp(-t * 5)));
  put(M.teeth, .9, .75, (t, st) => { st.p = (st.p || 0) + TAU * (92 + 14 * Math.sin(t * 60)) / SR; return Math.tanh(4 * Math.sin(st.p) + 6 * lp(st, 'a', nz(), .15)) * .7 * Math.min(1, t * 14) * Math.exp(-t * 2.4); }); // roar
  put(M.teeth + .62, .2, .9, (t, st) => { const c = lp(st, 'a', nz(), .7); return (c * 1.4 + Math.sin(TAU * 170 * t)) * Math.exp(-t * 34); }); whoosh(M.teeth + .55, .6);
  put(M.titanic + .7, 2.2, .3, (t, st) => { st.p = (st.p || 0) + TAU * (118 + 22 * Math.sin(t * 2.3) + 5 * Math.sin(t * 23)) / SR; return Math.tanh(2.4 * Math.sin(st.p) + Math.sin(st.p * 2.76)) * .5 * Math.sin(Math.min(1, t / 2.2) * Math.PI); }); // hull groan
  blub(L.fish.end - .25, .3, 200); put(M.land, .6, .55, (t, st) => lp(st, 'a', nz(), .03) * 4 * Math.exp(-t * 8) + .5 * Math.sin(TAU * 70 * t) * Math.exp(-t * 14)); // soft landing
  put(L.bottom.at + 2.6, .35, .3, (t, st) => { st.p = (st.p || 0) + TAU * (900 + 1800 * t) / SR; return Math.sin(st.p) * Math.exp(-t * 12); });
  for (let i = 0; i < 9; i++) put(M.bag + .2 + i * .19 + (i * 13 % 5) * .03, .09, .16, (t, st) => { const x = nz(); return (x - lp(st, 'a', x, .5)) * Math.exp(-t * 40); }, .4); // bag rustle
  put(M.wrap + .25, .25, .5, (t, st) => { const x = nz(); return (x - lp(st, 'a', x, .3)) * Math.exp(-t * 16); }); boing(M.wrap + .3, .18, 150);
}
