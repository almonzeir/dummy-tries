// Places every spoken line and every story beat on one clock. Fall durations come from the physics, not from taste.
import fs from 'fs'; import { fall, PLANETS } from './physics.mjs';
export function timeline(epId, voiceDir = 'build/voice') {
  const ep = JSON.parse(fs.readFileSync(`episodes/${epId}.json`)), V = JSON.parse(fs.readFileSync(`${voiceDir}/voice.json`)), L = {}, M = {};
  const say = (id, at) => (L[id] = { at: +at.toFixed(3), dur: V[id], end: +(at + V[id]).toFixed(3) }).end, F = {}; for (const p in PLANETS) F[p] = fall(PLANETS[p], 100);
  say('hook', .12); let e = say('earth', L.hook.end + .1); M.earth = { a: 0, hit: L.earth.at + .75 };
  M.mercury = { a: e + .25 }; e = say('mercury', M.mercury.a + .1); M.mercury.hit = e + 1.25; e = say('mercury2', M.mercury.hit + .28);
  M.mars = { a: e + .3 }; e = say('mars', M.mars.a + .05); M.mars.hit = e - .35;
  M.jupiter = { a: e + .75 }; say('jupiter', M.jupiter.a + .1); M.jupiter.hit = M.jupiter.a + F.jupiter.t; e = say('jupiter2', Math.max(L.jupiter.end + .12, M.jupiter.hit + .15)); M.crush = e - .45;
  M.giants = { a: e + .55 }; e = say('giants', M.giants.a + .05);
  M.venus = { a: e + .2 }; e = say('venus', M.venus.a + .1); M.venus.hit = e + .2; e = say('venus2', M.venus.hit + .25); say('melt', e + .15); M.melt = L.melt.at + 1.0; e = say('end', L.melt.end + .3); M.end = L.end.at; M.total = e + .7;
  const FPS = 30, frames = Math.round(M.total * FPS);
  return { id: ep.id, cuts: ep.cuts, title: ep.title, fps: FPS, frames, dur: frames / FPS, lines: ep.lines.map(l => ({ ...l, ...L[l.id] })), marks: M, falls: Object.fromEntries(Object.entries(F).map(([k, f]) => [k, { t: f.t, kmh: f.kmh, s: f.samples }])), planets: PLANETS };
}
if (process.argv[1]?.endsWith('timeline.mjs')) { const T = timeline(process.argv[2]); fs.writeFileSync('build/timeline.json', JSON.stringify(T)); console.log(T.dur, T.frames, JSON.stringify(T.marks), T.lines.map(l => l.id + '@' + l.at).join(' ')); }
