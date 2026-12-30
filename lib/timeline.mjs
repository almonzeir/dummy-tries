// Places every spoken line and story beat on one clock: node lib/timeline.mjs <episode>
import fs from 'fs'; import { pathToFileURL } from 'url'; import { fall, PLANETS } from './physics.mjs';
export async function timeline(id) {
  const ep = JSON.parse(fs.readFileSync(`episodes/${id}/episode.json`)), V = JSON.parse(fs.readFileSync('build/voice/voice.json')), L = {}, M = {}, F = {}; for (const p in PLANETS) F[p] = fall(PLANETS[p], 100);
  const say = (i, at) => { if (!(i in V)) throw new Error('no voice for line ' + i); L[i] = { at: +at.toFixed(3), dur: V[i], end: +(at + V[i]).toFixed(3) }; return L[i].end; };
  (await import(pathToFileURL(`episodes/${id}/beats.mjs`))).default({ say, L, M, F, V }); const miss = ep.lines.filter(l => !L[l.id]); if (miss.length) throw new Error('lines never placed: ' + miss.map(l => l.id)); const order = ep.lines.map(l => L[l.id]); order.forEach((l, i) => { if (i && l.at < order[i - 1].end - .001) throw new Error('lines overlap at ' + ep.lines[i].id); });
  const FPS = 30, frames = Math.round(M.total * FPS), needFalls = JSON.stringify(ep).includes('"physics":"falls"') || id === 'falling';
  return { id, cuts: ep.cuts, title: ep.title, fps: FPS, frames, dur: frames / FPS, lines: ep.lines.map(l => ({ ...l, ...L[l.id] })), marks: M, falls: needFalls ? Object.fromEntries(Object.entries(F).map(([k, f]) => [k, { t: f.t, kmh: f.kmh, s: f.samples }])) : {}, planets: PLANETS };
}
const T = await timeline(process.argv[2]); fs.writeFileSync('build/timeline.json', JSON.stringify(T)); console.log(T.dur + ' s', T.frames + ' frames', JSON.stringify(T.marks), T.lines.map(l => l.id + '@' + l.at).join(' '));
