import { readdir, readFile, stat } from 'node:fs/promises';
import { extname, join, resolve } from 'node:path';

const root = resolve('dist');
const htmlFiles = [];

async function walk(directory) {
  for (const entry of await readdir(directory)) {
    const path = join(directory, entry);
    const info = await stat(path);
    if (info.isDirectory()) await walk(path);
    else if (entry.endsWith('.html')) htmlFiles.push(path);
  }
}

await walk(root);
const missing = [];
const broken = [];

for (const file of htmlFiles) {
  const html = await readFile(file, 'utf8');
  for (const match of html.matchAll(/href="(\/[^"]*)"/g)) {
    const href = match[1].split('#')[0].split('?')[0];
    if (
      !href ||
      href.startsWith('//') ||
      (extname(href) && !href.endsWith('.html'))
    )
      continue;
    const candidate = href.endsWith('.html')
      ? join(root, href)
      : href.endsWith('/')
        ? join(root, href, 'index.html')
        : join(root, `${href}.html`);
    try {
      await stat(candidate);
    } catch {
      broken.push(`${file.replace(root, '')} -> ${href}`);
    }
  }
  if (!html.includes('<link rel="canonical"'))
    missing.push(file.replace(root, ''));
}

if (broken.length || missing.length) {
  if (broken.length)
    console.error(`Broken internal links:\n${[...new Set(broken)].join('\n')}`);
  if (missing.length)
    console.error(`Pages missing canonical URLs:\n${missing.join('\n')}`);
  process.exit(1);
}

console.log(`Validated ${htmlFiles.length} HTML pages.`);
