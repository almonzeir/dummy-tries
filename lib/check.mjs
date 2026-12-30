// Measures a finished video and fails on anything a viewer would notice: node lib/check.mjs video.mp4
import { spawnSync } from 'child_process'; import fs from 'fs'; const f = process.argv[2], T = JSON.parse(fs.readFileSync('build/timeline.json')), bad = [];
const run = (c, a) => { const r = spawnSync(c, a, { encoding: 'utf8', maxBuffer: 1e9 }); if (r.status) throw new Error(c + ' failed: ' + r.stderr?.slice(-400)); return r.stdout + r.stderr; };
const p = JSON.parse(run('ffprobe', ['-v', 'quiet', '-count_packets', '-show_streams', '-of', 'json', f])).streams, v = p.find(s => s.codec_type === 'video'), a = p.find(s => s.codec_type === 'audio');
if (!a) bad.push('no sound'); if (v.width !== 1080 || v.height !== 1920) bad.push(`size ${v.width}x${v.height}`); if (+v.nb_read_packets !== T.frames) bad.push(`frames ${v.nb_read_packets}, expected ${T.frames}`);
const o = run('ffmpeg', ['-hide_banner', '-nostats', '-i', f, '-vf', 'freezedetect=n=0.0003:d=1.2,blackdetect=d=0.4:pix_th=0.04', '-af', 'ebur128=peak=true', '-f', 'null', '-']);
const lufs = +o.match(/I:\s+(-?[\d.]+) LUFS\s+Threshold/)?.[1], peak = +o.match(/Peak:\s+(-?[\d.]+) dBFS/)?.[1]; if (!(lufs > -18 && lufs < -11)) bad.push(`loudness ${lufs} LUFS`); if (!(peak <= -.5)) bad.push(`peak ${peak} dBFS`);
for (const m of o.matchAll(/freeze_start: ([\d.]+)/g)) bad.push('frozen picture at ' + m[1] + ' s'); for (const m of o.matchAll(/black_start:([\d.]+)/g)) bad.push('black picture at ' + m[1] + ' s');
console.log(`frames ${v.nb_read_packets}  ${lufs} LUFS  peak ${peak} dBFS`); if (bad.length) { console.error('PROBLEMS\n- ' + bad.join('\n- ')); process.exit(1); } console.log('video ok');
