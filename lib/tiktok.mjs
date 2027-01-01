// Posts the oldest episode that is on YouTube but not yet on TikTok, through the channel's own Buffer account. At most one per run.
// Buffer's own post list is the memory: an episode whose title is already there is never posted again.
import fs from 'fs'; import { createHash } from 'crypto';
const key = process.env.BUFFER_API_KEY; if (!key) { console.log('Buffer is not connected yet. Nothing posted.'); process.exit(0); }
const REPO = process.env.GITHUB_REPOSITORY || 'almonzeir/dummy-tries', WAIT = +(process.env.WAIT_MS || 20000), BEFORE = ['falling'], dry = process.argv.includes('--dry');
const WRONG = '295f0c84c727b081993ff88a40210087c534f0cc14672b679df8326372512f9b'; // another project's Buffer account, must never be used here
const head = { authorization: 'Bearer ' + key, 'content-type': 'application/json' }, sleep = ms => new Promise(r => setTimeout(r, ms));
const gql = async (query, variables) => { const r = await fetch('https://api.buffer.com', { method: 'POST', headers: head, body: JSON.stringify({ query, variables }), signal: AbortSignal.timeout(60000) }), t = await r.text(); let j; try { j = JSON.parse(t); } catch {} if (!r.ok || !j || j.errors) throw new Error(`Buffer ${r.status}: ${j?.errors?.map(e => e.message).join('; ') || t.slice(0, 300)}`); return j.data; };

const orgs = (await gql('{ account { organizations { id } } }')).account.organizations; if (orgs.length !== 1) throw new Error(`expected one Buffer organization, found ${orgs.length}`);
const org = orgs[0].id; if (createHash('sha256').update(org).digest('hex') === WRONG) throw new Error('This key belongs to the wrong Buffer account. Nothing posted.');
const ch = (await gql('query($o: OrganizationId!) { channels(input: { organizationId: $o }) { id service isDisconnected isLocked } }', { o: org })).channels.filter(c => c.service === 'tiktok');
if (ch.length !== 1) throw new Error(`expected one TikTok channel in Buffer, found ${ch.length}`); if (ch[0].isDisconnected || ch[0].isLocked) throw new Error('TikTok must be reconnected in Buffer.');
const channel = ch[0].id, posts = []; let after = null;
do { const p = (await gql('query($a: String, $i: PostsInput!) { posts(first: 100, after: $a, input: $i) { edges { node { text status createdAt } } pageInfo { hasNextPage endCursor } } }', { a: after, i: { organizationId: org, filter: { channelIds: [channel] }, sort: [{ field: 'createdAt', direction: 'desc' }] } })).posts; posts.push(...p.edges.map(e => e.node)); after = p.pageInfo.hasNextPage ? p.pageInfo.endCursor : null; } while (after);
if (posts.some(p => Date.now() - new Date(p.createdAt) < 30 * 60e3)) { console.log('A post was made in the last 30 minutes. Nothing posted.'); process.exit(0); }

let id, y;
for (const d of JSON.parse(fs.readFileSync('published.json'))) {
  if (!d.video || BEFORE.includes(d.id)) continue;
  const e = JSON.parse(fs.readFileSync(`episodes/${d.id}/episode.json`)).youtube, mine = posts.filter(p => p.text?.startsWith(e.title)), failed = mine.filter(p => p.status === 'error').length;
  if (mine.length > failed) continue; if (failed > 1) { console.log(`${d.id} failed twice before, skipped`); continue; }
  id = d.id; y = e; break;
}
if (!id) { console.log('TikTok is up to date.'); process.exit(0); }
const text = `${y.title}\n\n${y.description}\n\n${y.tags.slice(0, 5).map(t => '#' + t.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '')).join(' ')}`;
console.log(`next: ${id}\n${text}`); if (dry) process.exit(0);

const up = await fetch('https://uploads.buffer.com/uploads/url', { method: 'POST', headers: { ...head, prefer: 'wait=60' }, body: JSON.stringify({ url: `https://github.com/${REPO}/releases/download/${id}/video.mp4`, metadata: { filename: `${id}.mp4`, organizationId: org } }), signal: AbortSignal.timeout(90000) }), ut = await up.text(); if (!up.ok) throw new Error(`Buffer refused the video (${up.status}): ${ut.slice(0, 300)}`);
const asset = JSON.parse(ut); let st = asset.status;
for (let i = 0; st === 'processing' && i < 15; i++) { await sleep(WAIT); st = (await gql('query($i: AssetsInput!) { assets(input: $i) { edges { node { id status } } } }', { i: { organizationId: org, ids: [asset.id] } })).assets.edges[0]?.node.status; } if (st !== 'ready') throw new Error(`video is ${st} in Buffer`);

const made = (await gql('mutation($i: CreatePostInput!) { createPost(input: $i) { ... on PostActionSuccess { post { id } } ... on MutationError { message } } }', { i: { channelId: channel, schedulingType: 'automatic', mode: 'shareNow', text, assets: [{ video: { id: asset.id, metadata: { thumbnailOffset: 3000 } } }], metadata: { tiktok: { isAiGenerated: true } } } })).createPost; if (!made.post) throw new Error('Buffer refused the post: ' + made.message);
for (let i = 0; i < 20; i++) { await sleep(WAIT); const p = (await gql('query($i: PostInput!) { post(input: $i) { status externalLink error { message } } }', { i: { id: made.post.id } })).post; if (p.status === 'sent') { console.log(`posted ${id}: ${p.externalLink}`); process.exit(0); } if (p.status === 'error') throw new Error('TikTok refused it: ' + p.error?.message); }
throw new Error('TikTok is still processing it. Look in Buffer.');
