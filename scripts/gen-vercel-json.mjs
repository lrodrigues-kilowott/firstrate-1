// Generates vercel.json (301 redirects + trailing slash) from src/data/redirects.json
import fs from 'node:fs';
const { redirects } = JSON.parse(fs.readFileSync('src/data/redirects.json', 'utf8'));
const cfg = {
  trailingSlash: true,
  redirects: redirects.flatMap(r => [
    { source: r.from, destination: r.to, permanent: true },
    ...(r.from.endsWith('/') ? [] : [{ source: r.from + '/', destination: r.to, permanent: true }]),
  ]),
};
fs.writeFileSync('vercel.json', JSON.stringify(cfg, null, 2) + '\n');
console.log(`vercel.json: ${cfg.redirects.length} redirect rules`);
