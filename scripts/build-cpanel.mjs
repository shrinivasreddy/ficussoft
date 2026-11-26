import { spawnSync } from 'node:child_process';
import { copyFileSync, writeFileSync } from 'node:fs';

const result = spawnSync(process.execPath, ['node_modules/next/dist/bin/next', 'build'], {
  stdio: 'inherit',
  env: { ...process.env, FICUS_STATIC_EXPORT: '1', FICUS_SITE_ORIGIN: 'https://www.ficussoft.com' },
});
if (result.status !== 0) process.exit(result.status || 1);
copyFileSync('deploy/cpanel.htaccess', '.next-cpanel/.htaccess');
writeFileSync('.next-cpanel/robots.txt', 'User-agent: *\nAllow: /\nSitemap: https://www.ficussoft.com/sitemap.xml\n');
writeFileSync('.next-cpanel/sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>https://www.ficussoft.com/</loc></url><url><loc>https://www.ficussoft.com/privacy/</loc></url></urlset>\n');
