import test from 'node:test';
import assert from 'node:assert/strict';
import {normalizeJob,sanitizeDescriptionHtml,textFromHtml} from '../lib.mjs';
import {jobibaCountryCode} from '../sources.mjs';

test('African feed imports retain country codes and safe normalized descriptions',()=>{
 const job=normalizeJob({title:'Finance Officer',company:'Example Employer',location:'Ghana',description:'<h2>Responsibilities</h2><p>Manage monthly reporting.</p><script>alert(1)</script><p>Subscribe to our newsletter</p>',source_url:'https://jobs.example.org/finance-officer',apply_url:'https://careers.example.org/apply/123',source_key:'africa_rss',external_id:'GH:123',country_code:'GH'});
 assert.equal(job.country_code,'GH');
 assert.match(job.description,/<h2>Responsibilities<\/h2>/);
 assert.match(job.description,/Manage monthly reporting/);
 assert.doesNotMatch(job.description,/script|alert|newsletter/i);
});

test('description cleanup preserves readable paragraphs and bullet lists',()=>{
 const html=sanitizeDescriptionHtml('ROLE OVERVIEW\nSupport the finance team.\n- Prepare reports\n- Reconcile accounts\n\nShare this job');
 const text=textFromHtml(html);
 assert.match(text,/Support the finance team/);
 assert.match(text,/Prepare reports/);
 assert.match(text,/Reconcile accounts/);
 assert.doesNotMatch(text,/Share this job/i);
});


test('Jobiba worldwide feed country matching only assigns the six intended markets',()=>{
 assert.equal(jobibaCountryCode('Dar es Salaam, Tanzania'),'TZ');
 assert.equal(jobibaCountryCode('Kigali, Rwanda'),'RW');
 assert.equal(jobibaCountryCode('Cairo, Egypt'),'EG');
 assert.equal(jobibaCountryCode('Tunis, Tunisia'),'TN');
 assert.equal(jobibaCountryCode('Addis Ababa, Ethiopia'),'ET');
 assert.equal(jobibaCountryCode('Harare, Zimbabwe'),'ZW');
 assert.equal(jobibaCountryCode('Lagos, Nigeria'),'');
 assert.equal(jobibaCountryCode('Remote, Africa'),'');
});

import {COUNTRY_SOURCE_KEYS,ADAPTERS,countryFeedUrls} from '../sources.mjs';
test('country Admin source accepts multiple newline-separated feed URLs',()=>{const urls=countryFeedUrls('https://jobs.example.org/rss\nhttps://careers.example.net/feed.xml');assert.deepEqual(urls,['https://jobs.example.org/rss','https://careers.example.net/feed.xml']);});
test('country feed URL validation rejects non-HTTPS and local addresses',()=>{assert.deepEqual(countryFeedUrls('http://jobs.example.org/rss\nhttps://localhost/feed'),[]);});
test('all sixteen approved countries have individual Admin feed adapters',()=>{assert.equal(Object.keys(COUNTRY_SOURCE_KEYS).length,16);for(const code of ['NG','GH','ZA','KE','UG','TZ','RW','EG','MA','TN','ET','ZM','ZW','CI','CM','SN']){assert.equal(COUNTRY_SOURCE_KEYS[code],`country_${code.toLowerCase()}`);assert.equal(typeof ADAPTERS[COUNTRY_SOURCE_KEYS[code]],'function');}});
