# The Dummy Tries It: how to make one episode

An English YouTube Shorts channel. A crash-test dummy goes through real physics, and a narrator explains it with dry humour. Everything is code: physics, voice (Kokoro), 3D (three.js), sound (synthesised) and render (GitHub Actions). No paid service, ever.

## What makes an episode good
1. **A question people argue about**, with one number that changes on screen: depth, speed, temperature, height, G-force. "Falling 100 m on every planet", "Sinking to the deepest point".
2. **The first second shows the dummy already in trouble.** No intro, no title card. Line one says "This dummy is ..." and what to watch.
3. **4 to 6 stages, and every stage has its own picture, its own joke and its own outcome.** The same gag twice is what YouTube calls repetitive content, and the channel would not be paid. Never reuse a previous episode's stages, props or ending.
4. **One surprise around 40%** (the anglerfish), **one funny ending**, then the teaser for the next episode (see "The story").
5. **True facts only.** Search for each number and keep the source link in `sources`. Compute what can be computed. If a number is uncertain, leave it out. Say "about" when rounding.
6. Short spoken sentences, 28 to 58 s in total, best 35 to 45. Simple words, dry tone, no slang, no "did you know".
7. Family friendly: cartoon pain is fine; no blood, weapons, self-harm, real people, brands, politics, religion or tragedies as jokes (the Titanic wreck was shown quietly, not as a joke). Nothing viewers could copy and get hurt.

## The story (every new episode, since 2 January 2027)
People come back for characters, not for facts. The facts stay true and the numbers stay on screen, but each episode is now one small story with the same two characters.
- **The dummy** is always confident and always wrong. He speaks 1 to 3 very short lines himself (`"who": "dummy"`). In the first 8 seconds he says **"I'll be fine."** Then he is not. Afterwards he never admits it ("That was on purpose."). New excuse every time.
- **Kevin** is his rival: shiny blue, golden hair, a medal. He is good at everything without trying, and polite about it, which makes it worse. 0 to 2 short lines (`"who": "kevin"`). He is in about two of every three episodes, in one or two stages, never the whole film, and never with the same joke twice. Introduce him in one short sentence the first time. He never insults anybody.
- **The score.** An episode with Kevin gives one point to somebody, said or shown in the last 10 seconds. `score` in `episode.json` is the total after this episode: take the newest finished episode that has one (none yet means 0 and 0). Kevin is usually ahead; the dummy wins about one in four, always by accident.
- **The teaser.** The last spoken line names the next episode's danger in one sentence, and asks something people can answer in one word, for example "Next, a volcano. Him or Kevin?" Write it in `next`: `{ "topic": "...", "line": "<id of that line>" }`. **The next episode must be about that topic**, so first check that you can find good facts for it. Never say "tomorrow" or a day: an episode can be late.
- Each film must also work for somebody who has never seen the channel. No recap.
- The story must change every time: a race, a bet, a favour, a rescue, a trap that catches the wrong one. Same story with a new place is repetitive content, and that is not paid.

## Files of an episode: `episodes/<id>/`
Read `episodes/ocean/` first (the best example), then `episodes/falling/`. Never change `page/`, `lib/` or `.github/`, or another episode.
- `episode.json`: `id` (= folder name), `title`, `ready` (false until you have looked at the preview), `voice` "am_michael", `speed` 1.08, `lines` [{id, text (spoken, numbers as words), show (caption, numbers as digits, same number of words where possible)}], `youtube` {title, description, tags}, `sources`, `next` {topic, line}, `score` {dummy, kevin}. A line with `who` "dummy" or "kevin" gets that character's own voice and caption colour; without `who` it is the narrator. 8 to 16 lines in total.
- `beats.mjs`: places every line on the clock. `say(id, at)` returns when the line ends. Put moments in `M` relative to the lines; set `M.total`. Leave 0.1 to 0.35 s between lines and 0.8 s at the end.
- `sound.mjs`: `put(at, seconds, volume, (t, state) => sample, pan)` plus `wind`, `whoosh(at, v)`, `crash(at, v)`, `boing(at, v, pitch)`. A soft background for the whole length, and a sound for every visible action. No music.
- `scene.js`: imports from `/page/kit.js`, defines `shot(t)` and `pose(t)`, ends with `run({ pose, shot, cuts, hits, blurAt })`.

## The toolkit (`page/kit.js`, `page/dummy.js`)
- **Every frame must depend only on `t`.** No `Math.random` (use `rnd()` once, while building), no state carried between frames, no clocks. Set the visibility and position of everything on every frame.
- `D` is the dummy inside `rig` (1.8 m tall, feet at y=0, faces +z). `applyPose(D, pose, flail, t)`; poses in `POSE` (idle, scream, watch, yawn, splat, chill, tada, hot), `blend(a, b, k)`. Fields: `al/ar/ll/lr` = [forward, outward, bend] in radians; `lid` 0 open to 1 shut; `px, py` pupils from -1 to 1; `mw, mh` mouth size; `brow` worried +, angry -; `wide` eye size. `hx, nx, ny, nz` body and head turns.
- `const K = makeKevin(); scene.add(K.root)` is Kevin: always use this one, never draw your own. Same joints as `D`; set `K.root.position`, `K.root.rotation` and `K.root.visible` on every frame and use `applyPose(K, pose, flail, t)`. `SMUG` is his normal face. His hair reaches y = 2.1. Side by side, put the two at x = -.55 and .6 with the camera at least 5.2 m away.
- `talk(pose, 'lineId', t)` returns the pose with a moving mouth while that line is spoken. Use it for every `dummy` and `kevin` line, show the speaker's face then, and turn the listener's eyes to him.
- `makeDummy()` makes other characters (recolour `mats.body`). `std(colour, roughness)`, `box`, `cyl`, `inst` make props.
- `look(px, py, pz, tx, ty, tz, up, fov)` sets the camera. The picture is 9:16: at distance d and fov 44 the visible width is only about 0.45 × d, so at 6.5 m keep things between x = -1.3 and 1.3.
- `mix, cl, ss(a, b, x)` (smooth step), `shake(u, amount)`, `doImpact`, `doStreaks`, `doPuffs`, `setWorld(planet, t)`. Hide what you don't use: `target, crater, puffs, streak, dust, chunks, cube, puddle, pf, watch, rings, G`.
- `hud.title`, `hud.age` (seconds since the title appeared), `hud.num = { v, unit, hot, u }` or `hud.label = { s, color, u }`. Titles sit at the top (y 150 to 400), captions at y 1300 of 1920. Keep faces between them.

## Look
Bright, thick, toy-like 3D with real light and shadow: the quality of the two finished episodes is the floor. Every stage gets its own light, colours and at least one detailed prop built from many parts. Big readable shapes, expressive eyes, clear silhouettes. Move the camera or the character all the time. Use anticipation, a fast action, then a held reaction.

## Steps
1. Read `episodes/*/episode.json`. **If the newest finished episode has `next`, its `topic` is your topic.** Otherwise take a topic that is clearly different from the last ones (different place, number and ending). See `IDEAS.md`; own ideas are welcome. Read `RESULTS.md`: when an episode has clearly more views than the others after 48 hours, ask what its hook and number had, and use that in a new situation. Never repeat the episode.
2. Check the facts, write the four files with `"ready": false`, and check the syntax with `node --check`.
3. Commit only `episodes/<id>/` on the branch `claude/episode-<id>` and push. GitHub makes a preview in about 5 minutes on the branch `preview/<id>`: `sheet1.jpg` to `sheet4.jpg` and `report.txt` (its last line names your commit).
4. **Look at every sheet like a strict art director.** Is the dummy visible and unobstructed, is anything cut off, too dark, floating, intersecting or ugly, does each picture say what the voice says, is the joke readable without sound? Fix and push again until it is really good. Normal is 3 to 6 rounds.
5. Set `"ready": true` and push. GitHub renders the film (about 25 minutes), checks it, saves it as the release `<id>` and copies the folder to main. The upload workflow posts one release a day, oldest first.
