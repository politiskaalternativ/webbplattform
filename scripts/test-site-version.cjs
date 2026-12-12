const test = require('node:test');
const assert = require('node:assert/strict');
const {parse,verify,display} = require('./site-version.cjs');
const html = (v,label=display(v)) => '<time id="site-version" datetime="'+v+'">'+label+'</time>';
const a = '2026-12-10T12:00Z', b = '2026-12-10T12:01Z', now = new Date(b);
test('valid newer version and migration',()=>{
  assert.equal(verify(html(b),html(a),now),b);
  assert.equal(verify(html(b),'old footer',now),b);
});
test('unchanged and older versions rejected',()=>{
  assert.throws(()=>verify(html(a)+'<!-- uppdaterat -->',html(a),now),/nyare/);
  assert.throws(()=>verify(html(a),html(b),now),/nyare/);
});
test('invalid calendar, format, display and duplicate version rejected',()=>{
  for(const x of [html('2026-02-30T12:00Z'),html('2026-12-10T12:00:00Z'),html(a,'wrong'),html(a)+html(a),''])
    assert.throws(()=>parse(x));
});
test('future version rejected',()=>assert.throws(()=>verify(html('2026-12-10T13:00Z'),html(a),now),/framtiden/));

test('unchanged page can keep its version', () => {
  assert.equal(verify(html(a), html(a), now), a);
});
