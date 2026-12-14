// The existing Netlify pages use same-origin fetch. Only H2 storefronts
// may read responses across origins. Verification still runs server-side.
const storefronts = new Set([
  'https://h2collection.it',
  'https://www.h2collection.it',
  'https://uv0yrb-7c.myshopify.com'
]);

function storefront(handler) {
  return async (event, context) => {
    const origin = event.headers?.origin ?? event.headers?.Origin;
    const allowed = storefronts.has(origin);
    const headers = { 'Cache-Control': 'no-store', Vary: 'Origin' };
    if (allowed) {
      headers['Access-Control-Allow-Origin'] = origin;
      headers['Access-Control-Allow-Methods'] = 'GET, POST, OPTIONS';
      headers['Access-Control-Allow-Headers'] = 'Content-Type';
    }
    if (event.httpMethod === 'OPTIONS') {
      return { statusCode: allowed ? 204 : 403, headers, body: '' };
    }
    // Preserve existing same-origin behaviour, including Netlify previews.
    const response = await handler(event, context);
    return { ...response, headers: { ...response.headers, ...headers } };
  };
}
module.exports = { storefront };
