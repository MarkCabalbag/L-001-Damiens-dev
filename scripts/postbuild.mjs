// Writes robots.txt, _headers and _redirects into dist/ based on the LAUNCHED flag (src/config/site.ts).
import fs from 'node:fs/promises';
import { LAUNCHED, CLIENT_DOMAIN } from '../src/config/site.ts';
import { redirects } from '../src/config/client.ts';

const launched = LAUNCHED && CLIENT_DOMAIN;
const baseHeaders = `/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()
/_astro/*
  Cache-Control: public, max-age=31536000, immutable
`;

if (launched) {
  await fs.writeFile('dist/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: https://${CLIENT_DOMAIN}/sitemap-index.xml\n`);
  await fs.writeFile('dist/_headers', baseHeaders);
  const lines = Object.entries(redirects).map(([from, to]) => `${from} ${to} 301`);
  await fs.writeFile('dist/_redirects', lines.join('\n') + '\n');
} else {
  await fs.writeFile('dist/robots.txt', 'User-agent: *\nDisallow: /\n');
  await fs.writeFile('dist/_headers', `/*\n  X-Robots-Tag: noindex, nofollow\n${baseHeaders.replace(/^\/\*\n/, '')}`);
  await fs.writeFile('dist/_redirects', '# Redirects from the old site are switched on at launch.\n');
}
console.log(`postbuild: ${launched ? 'LAUNCHED' : 'pre-launch (noindex)'} files written`);
