import { readFileSync } from 'node:fs';

const html = readFileSync('dist/coding/index.html', 'utf8').replace(/<!--[\s\S]*?-->/g, '');
const headings = Array.from(html.matchAll(/<h3\b[^>]*>([^<]*)<\/h3>/gi), match => match[1].trim());

for (const project of ['Tact', 'SpotZero']) {
  if (!headings.includes(project)) {
    throw new Error(`Missing project heading on /coding/: ${project}`);
  }
}
