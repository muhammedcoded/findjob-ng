import test from 'node:test';
import assert from 'node:assert/strict';
import {alertMatches} from '../alerts.mjs';

test('job alerts match any one of up to five selected categories',()=>{
 const alert={keywords:'',category:'Technology|Finance',location:'',country_code:'NG'};
 assert.equal(alertMatches(alert,{title:'Senior React Developer',company:'Acme',location:'Lagos',country_code:'NG',category:'Technology',excerpt:'',description:''}),true);
 assert.equal(alertMatches(alert,{title:'Accountant',company:'Acme',location:'Lagos',country_code:'NG',category:'Finance',excerpt:'',description:''}),true);
 assert.equal(alertMatches(alert,{title:'Nurse',company:'Acme',location:'Lagos',country_code:'NG',category:'Healthcare',excerpt:'',description:''}),false);
});

test('job alerts respect country while allowing worldwide roles',()=>{
 const alert={keywords:'',category:'Technology',location:'',country_code:'NG'};
 assert.equal(alertMatches(alert,{title:'Engineer',company:'A',location:'Accra',country_code:'GH',eligibility:'restricted',category:'Technology'}),false);
 assert.equal(alertMatches(alert,{title:'Engineer',company:'A',location:'Remote',country_code:'GH',eligibility:'global',category:'Technology'}),true);
});

test('job alerts respect category and selected state or region',()=>{
 const alert={keywords:'',category:'Technology',location:'Lagos',country_code:'NG'};
 assert.equal(alertMatches(alert,{title:'Engineer',company:'A',location:'Lagos, Nigeria',country_code:'NG',category:'Technology'}),true);
 assert.equal(alertMatches(alert,{title:'Engineer',company:'A',location:'Abuja, Nigeria',country_code:'NG',category:'Technology'}),false);
 assert.equal(alertMatches(alert,{title:'Engineer',company:'A',location:'Lagos, Nigeria',country_code:'NG',category:'Finance'}),false);
});
