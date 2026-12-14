const test = require('node:test');
const assert = require('node:assert/strict');
const { storefront } = require('../lib/storefront');

for (const name of ['challenge', 'subscribe']) {
  const { handler } = require('../netlify/functions/' + name);
  test(name + ': only exact H2 origins pass preflight', async () => {
    for (const origin of ['https://h2collection.it', 'https://www.h2collection.it', 'https://uv0yrb-7c.myshopify.com']) {
      const result = await handler({ httpMethod: 'OPTIONS', headers: { origin } });
      assert.equal(result.statusCode, 204);
      assert.equal(result.headers['Access-Control-Allow-Origin'], origin);
      assert.equal(result.headers['Access-Control-Allow-Headers'], 'Content-Type');
      assert.equal(result.headers['Access-Control-Allow-Credentials'], undefined);
      assert.equal(result.headers.Vary, 'Origin');
      const invalid = await handler({ httpMethod: 'POST', headers: { origin }, body: '{}' });
      assert.ok([400,503].includes(invalid.statusCode));
      assert.equal(invalid.headers['Access-Control-Allow-Origin'], origin);
    }
    for (const origin of [undefined, 'null', 'https://other.myshopify.com', 'https://h2collection.it.example.org', 'http://h2collection.it']) {
      const denied = await handler({ httpMethod: 'OPTIONS', headers: { origin } });
      assert.equal(denied.statusCode, 403);
      assert.equal(denied.headers['Access-Control-Allow-Origin'], undefined);
    }
  });
}
test('same-origin and preview requests keep their response without CORS grants', async () => {
  const run = storefront(async event => ({statusCode:409, headers:{'Content-Type':'application/json'}, body:event.body}));
  for (const origin of [undefined, 'https://demo.netlify.app', 'https://other.myshopify.com']) {
    const res = await run({httpMethod:'POST', headers:{origin}, body:'{}'});
    assert.equal(res.headers['Access-Control-Allow-Origin'], undefined);
    assert.equal(res.headers['Content-Type'], 'application/json');
    assert.equal(res.statusCode, 409);
    assert.equal(res.body, '{}');
  }
});
