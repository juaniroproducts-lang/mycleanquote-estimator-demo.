import assert from 'node:assert/strict';
import test from 'node:test';
import { DEMO, demoQuote } from '../src/demo-data.ts';

const sample = {
  service:'standard',sqft:1800,bedrooms:3,bathrooms:2,levels:1,pets:0,
  conditionLevel:2,lastProfessionalClean:'oneToThree',frequency:'oneTime',addOnIds:[]
};
const quote = (changes={}) => demoQuote({...sample,...changes},'',false);
const price = (changes={}) => quote(changes).quote.estimate.low;
test('simulated range is positive, ordered and deterministic', () => {
  const result=quote().quote.estimate;
  assert.equal(result.currency,'USD');
  assert(result.high>result.low && result.low>0);
  assert.deepEqual(result,quote().quote.estimate);
});
test('service, property, frequency and condition influence the estimate', () => {
  assert(price({service:'deep'})>price());
  assert(price({sqft:2200,bedrooms:4,bathrooms:3,levels:2,pets:1})>price());
  assert(price({frequency:'weekly'})<price());
  assert(price({conditionLevel:5})>price());
  assert(price({lastProfessionalClean:'never'})>price());
});
test('six extras are distinct, bilingual and counted once', () => {
  assert.equal(new Set(DEMO.addOns.map(a=>a.id)).size,6);
  for (const a of DEMO.addOns) {
    assert(a.nameEn && a.nameEs);
    assert(price({addOnIds:[a.id]})>price());
    assert.equal(price({addOnIds:[a.id,a.id]}),price({addOnIds:[a.id]}));
  }
});
test('demo confirmation never queues email or SMS', () => {
  const c=demoQuote(sample,'2027-01-10',true).confirmation;
  assert.equal(c.emailStatus,'not_configured');
  assert.equal(c.smsStatus,'not_configured');
  assert.equal(quote().confirmation.smsStatus,'not_requested');
  assert.equal(c.preferredDate,'2027-01-10');
});
test('fixture is bilingual with no real business contact data', () => {
  assert.deepEqual(DEMO.languages,['en','es']);
  for(const key of ['email','phone','website']) assert.equal(DEMO.business[key],'');
});
