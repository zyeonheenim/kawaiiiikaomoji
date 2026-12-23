// GET /api/visits        -> 今日 +1（同一访客每日仅计一次，cookie 去重）并返回计数
// GET /api/visits?peek=1 -> 只读，不计数（供后台/脚本查询）
// KV keys: d:YYYY-MM-DD（当日） / t（累计）
const TZ_OFFSET_MS = 8 * 3600 * 1000; // 统计口径：GMT+8
const BOT_RE = /bot|crawler|spider|curl|wget|python-requests|HeadlessChrome|PhantomJS|Puppeteer|preview/i;

function jsonBody(obj, extra) {
  return new Response(JSON.stringify(obj), {
    status: 200,
    headers: Object.assign({
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
      'access-control-allow-origin': '*'
    }, extra || {})
  });
}

export async function onRequest(context) {
  const { request, env } = context;
  const cors = {
    'access-control-allow-origin': '*',
    'access-control-allow-methods': 'GET, OPTIONS',
    'access-control-allow-headers': 'content-type',
    'access-control-max-age': '86400'
  };
  if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
  if (request.method !== 'GET') return jsonBody({ ok: false, error: 'method-not-allowed' }, cors);

  const kv = env && env.VISITS;
  if (!kv) return jsonBody({ ok: false, error: 'kv-not-bound' }, cors);

  const url = new URL(request.url);
  const peek = url.searchParams.get('peek') === '1';

  // 按 GMT+8 计算「今天」
  const day = new Date(Date.now() + TZ_OFFSET_MS).toISOString().slice(0, 10);

  // cookie 去重：同一浏览器一天只计 1 次
  const cookie = request.headers.get('cookie') || '';
  const m = cookie.match(/(?:^|;\s*)kvs=([^;]+)/);
  const already = !!(m && m[1] === day);

  const ua = request.headers.get('user-agent') || '';
  const isBot = !ua || BOT_RE.test(ua);

  let today = parseInt((await kv.get('d:' + day)) || '0', 10) || 0;
  let total = parseInt((await kv.get('t')) || '0', 10) || 0;

  const shouldCount = !peek && !already && !isBot;
  if (shouldCount) {
    today += 1;
    total += 1;
    // 写入放 waitUntil，不阻塞响应；KV 读改写存在极小并发竞态，小站可接受
    context.waitUntil(
      Promise.all([
        kv.put('d:' + day, String(today)),
        kv.put('t', String(total))
      ])
    );
  }

  const headers = {};
  if (shouldCount) {
    headers['set-cookie'] = 'kvs=' + day + '; Max-Age=86400; Path=/api/; SameSite=Lax; Secure';
  }
  return jsonBody({ ok: true, day, today, total, counted: shouldCount }, headers);
}
