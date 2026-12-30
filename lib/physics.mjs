// Straight-down fall with gravity, quadratic air drag and buoyancy, integrated numerically.
// Body: 75 kg, drag area 0.40 m2 (gives ~55 m/s terminal speed on Earth, the usual skydiver figure), density 1000 kg/m3.
export const BODY = { m: 75, CdA: 0.40, rho: 1000 };
export const PLANETS = { // g in m/s2 and air density in kg/m3 at the surface (gas giants: at the 1 bar level). NASA planetary fact sheets.
  mercury: { g: 3.70, rho: 0 }, venus: { g: 8.87, rho: 65 }, earth: { g: 9.80, rho: 1.217 }, mars: { g: 3.71, rho: 0.020 },
  jupiter: { g: 24.79, rho: 0.16 }, saturn: { g: 10.44, rho: 0.19 }, uranus: { g: 8.87, rho: 0.42 }, neptune: { g: 11.15, rho: 0.45 } };
export function fall({ g, rho }, h, dt = 1e-3) {
  const ge = g * (1 - rho / BODY.rho), k = rho * BODY.CdA / (2 * BODY.m); let v = 0, y = 0, t = 0; const s = [[0, 0, 0]]; let n = 0;
  while (y < h) { v += (ge - k * v * v) * dt; y += v * dt; t += dt; if (++n % 20 === 0) s.push([t, y, v]); }
  return { t, v, kmh: v * 3.6, samples: s, earthDrop: v * v / 2 / 9.8 };
}
if (process.argv[1]?.endsWith('physics.mjs')) for (const [n, p] of Object.entries(PLANETS)) { const f = fall(p, 100); console.log(n.padEnd(8), f.t.toFixed(2) + ' s', f.kmh.toFixed(1) + ' km/h', 'same hit as an Earth drop (no air) of', f.earthDrop.toFixed(1) + ' m'); }
