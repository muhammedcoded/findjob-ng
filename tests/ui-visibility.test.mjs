import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const html = await readFile(new URL('../public/index.html', import.meta.url), 'utf8');
const app = await readFile(new URL('../public/assets/app.js', import.meta.url), 'utf8');
const css = await readFile(new URL('../public/assets/style.css', import.meta.url), 'utf8');

test('public footer includes a working job alert subscription form', () => {
  assert.match(html, /id="footer-job-alert-form"/);
  assert.match(app, /footer-job-alert-form/);
});

test('job alert popup is present and uses a three-minute delay with a 24-hour cooldown', () => {
  assert.match(html, /id="job-alert-popup"/);
  assert.match(html, /id="popup-job-alert-form"/);
  assert.match(app, /180000/);
  assert.match(app, /86400000/);
  assert.match(css, /\.job-alert-popup-backdrop/);
});

test('employer workspace exposes inbox, hiring, offers and talent search navigation', () => {
  assert.match(app, /\['applications','♙','Inbox'\]/);
  assert.match(app, /\['hiring','▥','Hiring'\]/);
  assert.match(app, /\['offers','✉','Offers'\]/);
  assert.match(app, /\['talent','⌕','Talent Search'\]/);
  assert.match(app, /candidate-search-form/);
});
