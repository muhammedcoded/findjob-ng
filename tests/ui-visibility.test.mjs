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

test('employer workspace exposes inbox, hiring, offers and Hiring Agent instead of Talent Search', () => {
  assert.match(app, /\['applications','♙','Inbox'\]/);
  assert.match(app, /\['hiring','▥','Hiring'\]/);
  assert.match(app, /\['offers','✉','Offers'\]/);
  assert.match(app, /\['agent','✧','Hiring Agent'\]/);
  assert.match(app, /hiring-agent-intro/);
  assert.doesNotMatch(app, /\['talent','⌕','Talent Search'\]/);
});

test('job alert subscription is a separate section immediately above the footer', () => {
  const alertIndex = html.indexOf('<section class="job-alert-strip"');
  const footerIndex = html.indexOf('<footer class="footer">');
  assert.ok(alertIndex >= 0 && footerIndex > alertIndex);
  assert.ok(!html.includes('Explore jobs by Nigerian state'));
  assert.match(html, /The right job could be one email away/);
  assert.match(css, /\.job-alert-strip-heading\{text-align:center/);
  assert.match(css, /\.footer-alert-form button\{grid-column:1\/-1;justify-self:center/);
});

test('fourth footer area provides compact country, state and category selectors', () => {
  assert.match(html, /class="footer-explore-jobs"/);
  assert.match(html, /id="footer-country-select"/);
  assert.match(html, /id="footer-state-select"/);
  assert.match(html, /id="footer-category-select"/);
  assert.match(app, /footer-explore-submit/);
  assert.match(app, /stateSelect\.innerHTML/);
});


test('job alert forms use country, state, 1-5 categories and daily or weekly without keyword fields', () => {
  assert.doesNotMatch(html, /name="keywords"/);
  assert.doesNotMatch(app, /field\('keywords'/);
  assert.match(app, /between 1 and 5 job categories/);
  assert.match(app, /alertPreferenceFields/);
  assert.match(app, /data-alert-country/);
  assert.match(app, /data-alert-state/);
  assert.match(app, /value="weekly"/);
});

test('employer password recovery has request and update routes with branded reset page', async () => {
  const server = await readFile(new URL('../server.mjs', import.meta.url), 'utf8');
  assert.match(app, /id="employer-forgot-toggle"/);
  assert.match(app, /id="employer-forgot-form"/);
  assert.match(app, /\/employer-reset-password/);
  assert.match(server, /\/api\/employer\/forgot-password/);
  assert.match(server, /\/api\/employer\/reset-password/);
});

test('employer dashboard replaces Talent Search with Hiring Agent and caches overview for fast tab navigation', () => {
  assert.match(app, /\['agent','✧','Hiring Agent'\]/);
  assert.doesNotMatch(app, /Talent Search/);
  assert.match(app, /hiring-agent-intro/);
  assert.match(app, /let overview=state\.employerOverview/);
  assert.match(app, /Promise\.all\(\[employerApi\('\/api\/employer\/applications'\),employerApi\('\/api\/employer\/jobs'\)\]\)/);
});
