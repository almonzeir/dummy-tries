// Speaks every line with Kokoro (free, Apache-2.0, runs on CPU), trims silence, writes build/voice/<id>.wav + voice.json
import fs from 'fs'; import { KokoroTTS } from 'kokoro-js';
const ep = JSON.parse(fs.readFileSync(`episodes/${process.argv[2]}/episode.json`)); const only = process.argv[3]; const voice = only || ep.voice;
const WHO = { dummy: { voice: 'am_puck', speed: 1.12 }, kevin: { voice: 'am_fenrir', speed: 1.02 } }; // who speaks: no `who` = the narrator
const dir = only ? `build/try-${only}` : 'build/voice'; fs.mkdirSync(dir, { recursive: true });
const tts = await KokoroTTS.from_pretrained('onnx-community/Kokoro-82M-v1.0-ONNX', { dtype: 'fp32', device: 'cpu' }); const out = {};
for (const l of ep.lines) {
  const a = await tts.generate(l.text, { voice: only || WHO[l.who]?.voice || voice, speed: l.speed || WHO[l.who]?.speed || ep.speed }), sr = a.sampling_rate; let d = a.audio, i = 0, j = d.length - 1;
  while (i < j && Math.abs(d[i]) < .012) i++; while (j > i && Math.abs(d[j]) < .012) j--; d = d.slice(Math.max(0, i - sr * .02 | 0), Math.min(d.length, j + sr * .06 | 0));
  const b = Buffer.alloc(44 + d.length * 2); b.write('RIFF', 0); b.writeUInt32LE(36 + d.length * 2, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22); b.writeUInt32LE(sr, 24); b.writeUInt32LE(sr * 2, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(d.length * 2, 40);
  d.forEach((x, n) => b.writeInt16LE(Math.max(-1, Math.min(1, x)) * 32767 | 0, 44 + n * 2)); fs.writeFileSync(`${dir}/${l.id}.wav`, b); out[l.id] = +(d.length / sr).toFixed(3);
}
fs.writeFileSync(`${dir}/voice.json`, JSON.stringify(out, null, 1)); console.log(out, 'total', Object.values(out).reduce((a, b) => a + b).toFixed(1));
