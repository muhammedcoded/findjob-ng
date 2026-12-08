import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const server = fs.readFileSync(new URL('../server.mjs', import.meta.url), 'utf8');
const app = fs.readFileSync(new URL('../public/assets/app.js', import.meta.url), 'utf8');
const template = fs.readFileSync(new URL('../docs/SUPABASE-RESET-PASSWORD-TEMPLATE-v2.6.54.html', import.meta.url), 'utf8');

test('branded recovery route verifies recovery token hashes server-side with Supabase', () => {
  assert.match(server, /route==='\/auth\/verify'/);
  assert.match(server, /\/auth\/v1\/verify/);
  assert.match(server, /token_hash:tokenHash,type:'recovery'/);
  assert.match(server, /SUPABASE_ANON_KEY/);
  assert.match(server, /\/employer-reset-password#\$\{fragment\}/);
  assert.match(server, /Referrer-Policy':'no-referrer'/);
});

test('branded reset template uses TokenHash for both button and fallback link', () => {
  assert.equal((template.match(/\/auth\/verify\?token_hash=\{\{ \.TokenHash \}\}&amp;type=recovery/g) || []).length, 2);
  assert.doesNotMatch(template, /\.ConfirmationURL/);
});

test('employer reset page reports invalid and expired branded links', () => {
  assert.match(app, /invalid\|\|!accessToken/);
  assert.match(app, /invalid, expired or has already been used/);
});
