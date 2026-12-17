import cors from '../../lib/storefront.js';

export function hint(geo) {
  if (geo?.country?.code !== 'IT') return null;
  const code = String(geo.subdivision?.code || '').toUpperCase().replace(/^IT-/, '');
  if (['82','AG','CL','CT','EN','ME','PA','RG','SR','TP'].includes(code)) return 'sicilia';
  // Only known regional codes. Unknown province, country or IP -> manual choice.
  if ('21 23 25 32 34 36 42 45 52 55 57 62 65 67 72 75 77 78 88'.split(' ').includes(code)) return 'resto_italia';
  return null;
}

export default async function region(request, context) {
  const handler = cors.storefront(async () => ({
    statusCode:request.method === 'GET' ? 200 : 405,
    headers:{'Content-Type':'application/json'},
    body:JSON.stringify({suggestion:hint(context.geo)})
  }));
  const r = await handler({httpMethod:request.method,headers:{origin:request.headers.get('origin')}});
  return new Response(r.body || null, {status:r.statusCode,headers:r.headers});
}
