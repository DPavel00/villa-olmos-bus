// Intermediario para la app «Ómnibus Villa Olmos» (Cloudflare Workers, plan gratuito).
// Pide a la Intendencia de Montevideo las posiciones en vivo de las líneas indicadas
// y se las devuelve a la app: desde el navegador, la app no puede leerlas directamente.

const APP = 'https://dpavel00.github.io';
const IM = 'https://www.montevideo.gub.uy/buses/rest/stm-online';

export default {
  async fetch(request) {
    const cors = {
      'Access-Control-Allow-Origin': APP,
      'Access-Control-Allow-Methods': 'GET, OPTIONS',
      'Vary': 'Origin'
    };
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
    if (request.method !== 'GET') return responder({ error: 'Solo se admite GET' }, 405, cors);

    const url = new URL(request.url);
    const empresa = (url.searchParams.get('empresa') || '41').replace(/\D/g, '').slice(0, 3) || '41';
    const lineas = (url.searchParams.get('lineas') || '')
      .split(',')
      .map(s => s.trim().toUpperCase())
      .filter(s => /^[A-Z0-9]{1,6}$/.test(s))
      .slice(0, 12);
    if (!lineas.length) return responder({ error: 'Indica las líneas, por ejemplo ?lineas=R10,R11' }, 400, cors);

    try {
      const r = await fetch(IM, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ subsistema: '-1', empresa, lineas }),
        signal: AbortSignal.timeout(8000)
      });
      const texto = await r.text();
      return new Response(texto, {
        status: r.ok ? 200 : 502,
        headers: { ...cors, 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }
      });
    } catch (e) {
      return responder({ error: 'La Intendencia no respondió' }, 504, cors);
    }
  }
};

function responder(datos, status, cors) {
  return new Response(JSON.stringify(datos), {
    status,
    headers: { ...cors, 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }
  });
}
