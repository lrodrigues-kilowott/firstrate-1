// Generates vercel.json (301 redirects, each old path matched with and without trailing slash so there is never a redirect chain) from src/data/redirects.json
import fs from 'node:fs';
const { redirects } = JSON.parse(fs.readFileSync('src/data/redirects.json', 'utf8'));
const cfg = {
  redirects: redirects.flatMap(r => [
    { source: r.from, destination: r.to, permanent: true },
    ...(r.from.endsWith('/') ? [] : [{ source: r.from + '/', destination: r.to, permanent: true }]),
  ]),
};
// Security headers on every response. The CSP allows what the site actually loads: self-hosted assets, Google Fonts, Google Tag Manager
// (and its analytics endpoints), the Sanity image CDN and the stock videos hosted on Pexels. Inline scripts are needed for JSON-LD, consent defaults and GTM.
const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' data: https://fonts.gstatic.com",
  "img-src 'self' data: blob: https://cdn.sanity.io https://www.googletagmanager.com https://*.google-analytics.com https://*.googletagmanager.com",
  "media-src 'self' https://videos.pexels.com",
  "connect-src 'self' https:",
  "frame-src https://www.googletagmanager.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self' https:",
  "frame-ancestors 'none'",
].join('; ');
const headers = [
  { key: 'Content-Security-Policy', value: csp },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=()' },
];
cfg.headers = [{ source: '/(.*)', headers }];
fs.writeFileSync('vercel.json', JSON.stringify(cfg, null, 2) + '\n');
console.log(`vercel.json: ${cfg.redirects.length} redirect rules, ${headers.length} security headers`);
