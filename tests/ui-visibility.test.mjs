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
  const alertIndex = html.indexOf('<section class="job-alert-strip home-only-alert"');
  const footerIndex = html.indexOf('<footer class="footer">');
  assert.ok(alertIndex >= 0 && footerIndex > alertIndex);
  assert.ok(!html.includes('Explore jobs by Nigerian state'));
  assert.match(html, /Get Job Alerts in Your Inbox/);
  assert.match(css, /body:not\(\.landing-home-route\) \.job-alert-strip/);
  assert.match(css, /\.job-alert-submit\{align-self:center/);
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

test('job alert signup section and popup share the approved branded layout and transparent logo',()=>{
  assert.match(html,/id="home-job-alerts"/);
  assert.equal((html.match(/findjobafrica-logo-transparent\.webp/g)||[]).length,2);
  assert.match(html,/class="job-alert-benefits"/);
  assert.match(html,/id="popup-job-alert-form" class="job-alert-form"/);
  assert.match(css,/\.job-alert-popup-card/);
});

test('job alert signup is restricted to the homepage while private management links remain available',()=>{
  assert.match(app,/document\.body\.classList\.contains\('landing-home-route'\)/);
  assert.match(app,/if\(!home\)\{if\(popup\)popup\.hidden=true;return;\}/);
  assert.match(app,/Create your job alert on the homepage/);
  assert.match(app,/180000/);
  assert.match(app,/86400000/);
});

test('filtered job listings are not treated as the homepage for alert placement',()=>{
  assert.match(app,/\['country','q','category','state','page'\]\.some\(key=>homeParams\.has\(key\)\)/);
  assert.match(app,/document\.body\.classList\.remove\('landing-home-route'\);initJobAlertCapture\(\)/);
});


test('mobile navigation uses a drawer, overlay, icons and closes after navigation', () => {
  assert.match(html, /id="mobile-nav-backdrop"/);
  assert.match(html, /fa-solid fa-house/);
  assert.match(html, /class="drawer-post-job"/);
  assert.match(html, /class="drawer-primary-cta"/);
  assert.match(app, /closeMobileNavigation/);
  assert.match(app, /event\.target\.closest\('#main-nav a'\)/);
  assert.match(css, /#main-nav\.open/);
  assert.match(css, /mobile-nav-backdrop/);
});

test('mobile job feed controls and job text receive readable sizing', () => {
  assert.match(css, /\.feed-controls\{display:grid!important/);
  assert.match(css, /\.job-name\{display:block;width:100%;text-align:left;font-size:18px/);
  assert.match(css, /\.excerpt\{font-size:15px!important;line-height:1\.58/);
  assert.match(css, /#sort-select\{grid-column:1\/-1\}/);
});

test('mobile advertisements use responsive two-column cards and undistorted images', () => {
  assert.match(css, /#left-ads,#right-ads-top,#right-ads-bottom\{display:grid!important;grid-template-columns:repeat\(2,minmax\(0,1fr\)\)/);
  assert.match(css, /object-fit:contain!important/);
});

test('employer login hides the welcome hero on mobile and emphasizes account creation', () => {
  assert.match(css, /body\.employer-route \.employer-auth-intro\{display:none!important\}/);
  assert.match(app, /create-employer-account-link/);
});
