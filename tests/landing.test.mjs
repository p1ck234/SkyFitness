import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
const html = readFileSync(join(root, 'index.html'), 'utf8');

test('public landing contains five directions and works without scripts or authentication', () => {
  assert.match(html, /<h1[^>]*>Движение/);
  assert.equal((html.match(/<article class="course-card">/g) || []).length, 5);
  assert.doesNotMatch(html, /<script\b|<form\b|firebase|href="\/(?:login|registration|profile)"/i);
});

test('landing images, stylesheet and internal anchors exist locally', () => {
  for (const [, path] of html.matchAll(/(?:src|href)="(\/[^"#]+)"/g)) {
    const local = path.startsWith('/src/') ? join(root, path.slice(1)) : join(root, 'public', path.slice(1));
    assert.ok(existsSync(local), `Missing asset ${path}`);
  }
  for (const [, anchor] of html.matchAll(/href="#([^"]+)"/g)) {
    assert.ok(html.includes(`id="${anchor}"`), `Missing anchor ${anchor}`);
  }
});
