# dummy-tries

A code-only animation pipeline: physics → voice → 3D → video. Nothing here uses a paid service.

- `lib/physics.mjs`: falls with gravity, air drag and buoyancy
- `lib/voice.mjs`: narration with Kokoro (Apache-2.0)
- `page/`: the three.js film; every frame depends only on its number, so parts can render on different machines
- `lib/render.mjs`, `lib/mix.mjs`: frames, sound effects, final video

Run: `npm ci && node lib/voice.mjs falling && node lib/timeline.mjs falling && node lib/render.mjs --out build/picture.mp4 && node lib/mix.mjs build/picture.mp4 renders/falling.mp4`
