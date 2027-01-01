# dummy-tries

A code-only animation studio: real physics → voice → 3D → sound → video. No paid service.

- `PLAYBOOK.md`: how an episode is made · `IDEAS.md`: topics
- `episodes/<id>/`: script, timing, sounds, scene · `page/`: the 3D toolkit · `lib/`: voice, timeline, render, mix, checks
- `render.yml`: push an episode → preview → film → release (the queue) · `upload.yml`: one release a day to YouTube, once connected · `tiktok.yml`: the same episode to TikTok right after, through Buffer (secret `BUFFER_API_KEY`)

On your computer: `npm ci && bash lib/preview.sh ocean`, then `node lib/render.mjs --out build/picture.mp4 && node lib/mix.mjs build/picture.mp4 renders/ocean.mp4 && node lib/check.mjs renders/ocean.mp4`

Voice: Kokoro (Apache-2.0). Font: Lilita One (OFL). 3D: three.js (MIT).
