export default function ({ T, M, SR, TAU, nz, put, lp, wind, whoosh, crash, boing }) {
const sp = (P, u) => { const S = T.falls[P].s; return S[Math.max(0, Math.min(S.length - 1, u / .02 | 0))][2]; }, li = Object.fromEntries(T.lines.map(l => [l.id, l]));
wind(0, M.earth.hit, t => sp('earth', T.falls.earth.t + t - M.earth.hit), 0, .85); wind(M.mars.a, M.mars.hit, t => 14, 0, .3); wind(M.jupiter.a, M.crush, t => t < M.jupiter.hit ? sp('jupiter', t - M.jupiter.a) : 46, 0, .62); wind(M.giants.a, M.venus.a, () => 40, 0, .5); wind(M.venus.a, M.venus.hit, () => 14, 1, .9); wind(M.venus.hit, T.dur, () => 5, 1, .45);
for (const k of ['mercury', 'mars', 'jupiter', 'giants', 'venus']) whoosh(M[k].a); T.cuts.forEach(c => whoosh(M.giants.a + .05 + c, .35));
crash(M.earth.hit, 1); boing(M.earth.hit + .42, .22); crash(M.mercury.hit, .8); boing(M.mercury.hit + .42, .2, 150); crash(M.mars.hit, .85); boing(M.mars.hit + .42, .18, 170);
put(M.earth.hit + 2.9, .1, .3, t => Math.sin(TAU * 130 * t) * Math.exp(-t * 45)); // the raised arm drops
for (let t = M.mercury.a + 1.5, i = 0; t < M.mercury.hit - .6; t += .5, i++) put(t, .05, .32, x => (Math.sin(TAU * (i % 2 ? 1500 : 2000) * x) + .5 * Math.sin(TAU * 3900 * x)) * Math.exp(-x * 120), .2); // watch ticking
put(M.mars.hit + .4, .12, .14, t => Math.sin(TAU * 1250 * t) * Math.exp(-t * 12), -.5); put(M.mars.hit + .55, .16, .14, t => Math.sin(TAU * 1700 * t) * Math.exp(-t * 12), -.5); // rover notices
put(M.jupiter.hit + .15, .5, .3, (t, st) => { st.p = (st.p || 0) + TAU * (520 - 480 * t) / SR; return Math.sign(Math.sin(st.p)) * .3 * Math.exp(-t * 4); });
put(M.crush - 1.7, 1.7, .5, (t, st) => { const e = (t / 1.7) ** 2; st.p = (st.p || 0) + TAU * (55 + 45 * e + 12 * Math.sin(t * 40)) / SR; const s = Math.sin(st.p); return Math.tanh(3 * s) * .45 * e + lp(st, 'a', nz(), .1) * e * .8; });
put(M.crush, .4, .95, (t, st) => { st.p = (st.p || 0) + TAU * (90 + 500 * Math.exp(-t * 40)) / SR; return Math.sin(st.p) * Math.exp(-t * 12) + lp(st, 'a', nz(), .5) * Math.exp(-t * 60); }); boing(M.crush + .05, .22, 260);
put(M.venus.hit, .4, .4, (t, st) => lp(st, 'a', nz(), .05) * 3 * Math.exp(-t * 11)); [523, 659, 784, 1047].forEach((f, i) => put(M.venus.hit + .55 + i * .08, .5, .15, t => (Math.sin(TAU * f * t) + .3 * Math.sin(TAU * 2 * f * t)) * Math.exp(-t * 7)));
put(li.melt.at + .3, T.dur - li.melt.at - .4, .2, (t, st) => { const x = nz(); return (x - lp(st, 'a', x, .35)) * (.35 + .65 * Math.abs(lp(st, 'c', nz(), .002)) * 14) * Math.min(1, t / .8) * Math.exp(-t * .22); }); // sizzle
put(M.melt, 1.5, .3, (t, st) => { st.p = (st.p || 0) + TAU * (420 * Math.exp(-t * 1.5) + 14 * Math.sin(t * 34)) / SR; return Math.sin(st.p) * Math.sin(Math.min(1, t / 1.5) * Math.PI); }); for (let i = 0; i < 7; i++) put(M.melt + 1.2 + i * .47 + (i * 13 % 5) * .05, .09, .16, (t, st) => { st.p = (st.p || 0) + TAU * (260 + 3200 * t + i * 25) / SR; return Math.sin(st.p) * Math.exp(-t * 35); }, i % 2 ? .4 : -.4);
}
