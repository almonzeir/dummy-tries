export default function ({ T, M, L, SR, TAU, nz, put, lp, wind, whoosh, crash, boing }) {
  const E = T.dur; // the wind itself: every place has its own strength
  wind(0, M.beach, () => 15, false, .7); wind(M.beach, M.tunnel, t => 28 + 6 * Math.sin(t * 2), false, .8);
  wind(M.tunnel, M.off + .5, t => t < M.off ? 26 : 26 * Math.max(0, 1 - (t - M.off) * 2.2), true, .5); wind(M.peak, M.twist, t => 40 + 8 * Math.sin(t * 3), false, .85);
  wind(M.twist, M.neptune, t => 48, true, .4); wind(M.neptune, E, t => 48 + 8 * Math.sin(t * 1.7), false, .7);
  put(0, E, .1, (t, st) => lp(st, 'a', nz(), .02) * 4); // quiet room tone under everything
  put(0, M.beach, .13, (t, st) => { const x = nz(); return (x - lp(st, 'a', x, .4)) * (.6 + .4 * Math.sin(t * 7)); }); // rain
  const flap = (a, b, r, v) => { for (let t = a; t < b; t += r * (1 + .3 * Math.sin(t * 13))) put(t, .07, v, (x, st) => lp(st, 'a', nz(), .25) * 2.4 * Math.exp(-x * 50)); }; // cloth
  flap(.1, M.flip, .13, .4); flap(M.flip + .15, M.gone + .4, .07, .4);
  const thump = (at, v, f = 70) => put(at, .3, v, (t, st) => Math.sin(TAU * f * t) * Math.exp(-t * 16) + lp(st, 'a', nz(), .1) * 2 * Math.exp(-t * 24));
  const squeak = (at, d, v, f0, f1) => put(at, d, v, (t, st) => { st.p = (st.p || 0) + TAU * (f0 + (f1 - f0) * t / d + 40 * Math.sin(t * 90)) / SR; return Math.tanh(1.5 * Math.sin(st.p)) * Math.sin(Math.min(1, t / d) * Math.PI); });
  thump(.95, .6); squeak(1.05, .5, .1, 900, 620); whoosh(M.flip, .8); boing(M.flip + .04, .35, 240); put(M.flip, .12, .8, (t, st) => { const x = nz(); return (x - lp(st, 'a', x, .3)) * Math.exp(-t * 45); }); whoosh(M.gone + .1, .8);
  whoosh(M.beach, .5); for (let i = 0; i < 3; i++) put(M.beach + .2 + i * 1.7, 1.8, .4, (t, st) => { const x = lp(st, 'a', nz(), .14); return x * Math.sin(Math.min(1, t / 1.8) * Math.PI) ** 2 * 1.8; }, i % 2 ? .4 : -.4); // surf
  for (let i = 0; i < 5; i++) put(M.beach + .5 + i * .8, .5, .09, (t, st) => { st.p = (st.p || 0) + TAU * (140 + 60 * Math.sin(t * 8)) / SR; return Math.tanh(4 * Math.sin(st.p)) * Math.sin(t / .5 * Math.PI); }); // palm creaks
  whoosh(M.flam - .05, .7); thump(M.flam, .8, 110); squeak(M.flam + .03, .32, .28, 520, 1150); squeak(M.flam + .45, .2, .16, 1000, 700);
  whoosh(M.tunnel, .5); put(M.tunnel, M.net - M.tunnel, .22, (t, st) => { const o = M.off - M.tunnel, k = t < o ? 1 : Math.max(0, 1 - (t - o) * 1.1); st.p = (st.p || 0) + TAU * (60 + 90 * k) / SR; return (Math.sin(st.p) + .5 * Math.sin(st.p * 2) + .3 * Math.sin(st.p * 3)) * k; }); // the fan spins down
  put(M.off - .03, .12, .9, (t, st) => { const x = nz(); return (x - lp(st, 'a', x, .5)) * Math.exp(-t * 60) + Math.sin(TAU * 210 * t) * Math.exp(-t * 40); }); // plug out
  squeak(M.drop, .3, .22, 1300, 500); thump(M.net, 1, 60); boing(M.net + .02, .5, 130);
  whoosh(M.peak, .6); const clink = (at, v) => { for (const f of [2100, 3370, 4900]) put(at, .22, v, t => Math.sin(TAU * f * t) * Math.exp(-t * 26)); }; for (let t = M.peak + .2, i = 0; t < M.snap; t += .23 + .1 * (i++ * 7 % 5) / 5) clink(t, .05 + .03 * (i % 3));
  clink(M.snap, .35); crash(M.snap, .3); whoosh(M.snap + .15, 1); 
  put(M.twist, M.neptune - M.twist, .28, (t, st) => { st.p = (st.p || 0) + TAU * (41 + 5 * Math.sin(t * 2.1)) / SR; return (Math.sin(st.p) + .6 * Math.sin(st.p * 1.5)) * (.7 + .3 * Math.sin(t * 11)) + lp(st, 'a', nz(), .012) * 7; }); // the freight train
  for (let t = M.twist + .5; t < M.neptune - .4; t += 1.15) whoosh(t, .45); whoosh(M.cow, .7);
  put(L.cow.end + .02, .75, .42, (t, st) => { const k = t / .75; st.p = (st.p || 0) + TAU * (150 + 45 * Math.sin(Math.min(1, k * 1.2) * Math.PI) + 3 * Math.sin(t * 40)) / SR; const s = Math.tanh(3 * Math.sin(st.p)) + .4 * Math.sin(st.p * 3); return lp(st, 'm', s, .05 + .1 * Math.sin(k * Math.PI)) * 1.5 * Math.sin(k * Math.PI); }); // moo
  for (let i = 0; i < 4; i++) put(M.cow + .3 + i * .62, .5, .08, t => (Math.sin(TAU * 1240 * t) + .5 * Math.sin(TAU * 1870 * t)) * Math.exp(-t * 11), .3); // bell
  whoosh(M.neptune, .9); put(M.neptune, E - M.neptune, .14, t => Math.sin(TAU * 55 * t) * (.6 + .4 * Math.sin(t * 1.3)) + .4 * Math.sin(TAU * 82.6 * t));
  whoosh(M.back + .25, .9); thump(M.back + .55, .8, 85); boing(M.back + .57, .4, 170); flap(M.back + .1, M.back + .5, .06, .4);
}
