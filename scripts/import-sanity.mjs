// Uploads the seed content (and prototype images) into a Sanity dataset.
// Usage: SANITY_PROJECT_ID=xxx SANITY_WRITE_TOKEN=xxx node scripts/import-sanity.mjs
import fs from 'node:fs';
import path from 'node:path';
import { createClient } from '@sanity/client';

const projectId = process.env.SANITY_PROJECT_ID, token = process.env.SANITY_WRITE_TOKEN, dataset = process.env.SANITY_DATASET || 'production';
if (!projectId || !token) { console.error('Set SANITY_PROJECT_ID and SANITY_WRITE_TOKEN'); process.exit(1); }
const client = createClient({ projectId, dataset, token, apiVersion: '2025-01-01', useCdn: false });
const docs = JSON.parse(fs.readFileSync('src/data/seed.json', 'utf8'));
const cache = new Map();
async function upload(name) {
  if (!cache.has(name)) {
    const asset = await client.assets.upload('image', fs.createReadStream(path.join('public/assets/img', name)), { filename: name });
    cache.set(name, asset._id); console.log('  uploaded', name);
  }
  return cache.get(name);
}
async function walk(o) {
  if (Array.isArray(o)) { for (const x of o) await walk(x); return; }
  if (o && typeof o === 'object') {
    if (o._type === 'image' && o.localSrc) { o.asset = { _type: 'reference', _ref: await upload(o.localSrc) }; delete o.localSrc; o._type = 'richImage'; }
    for (const v of Object.values(o)) await walk(v);
  }
}
for (const d of docs) await walk(d);
const tx = client.transaction();
docs.forEach(d => tx.createOrReplace(d));
await tx.commit();
console.log(`Imported ${docs.length} documents into ${projectId}/${dataset}`);
