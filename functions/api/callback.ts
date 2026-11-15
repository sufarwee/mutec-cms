// Cloudflare Pages Function: GET /api/callback -> แลก code เป็น token แล้วส่งกลับให้หน้า /admin (Decap CMS)
interface Env { GITHUB_CLIENT_ID?: string; GITHUB_CLIENT_SECRET?: string }

const page = (status: 'success' | 'error', payload: unknown, origin: string) =>
  new Response(
    `<!doctype html><script>
(function(){
  var msg='authorization:github:${status}:'+${JSON.stringify(JSON.stringify(payload))};
  window.addEventListener('message',function(e){
    if(e.data==='authorizing:github'){window.opener.postMessage(msg,e.origin);window.close();}
  });
  window.opener.postMessage('authorizing:github','${origin}');
})();
</script>`,
    { headers: { 'content-type': 'text/html; charset=utf-8', 'Set-Cookie': 'oauth_state=; Path=/api; Max-Age=0' } },
  );

export const onRequestGet = async ({ request, env }: { request: Request; env: Env }): Promise<Response> => {
  if (!env.GITHUB_CLIENT_ID || !env.GITHUB_CLIENT_SECRET) return new Response('Missing GitHub OAuth env', { status: 500 });
  const url = new URL(request.url);
  const code = url.searchParams.get('code');
  const state = url.searchParams.get('state');
  const cookie = /(?:^|;\s*)oauth_state=([^;]+)/.exec(request.headers.get('Cookie') || '')?.[1];
  if (!code || !state || state !== cookie) return page('error', { message: 'invalid state' }, url.origin);
  const res = await fetch('https://github.com/login/oauth/access_token', {
    method: 'POST',
    headers: { 'content-type': 'application/json', accept: 'application/json' },
    body: JSON.stringify({ client_id: env.GITHUB_CLIENT_ID, client_secret: env.GITHUB_CLIENT_SECRET, code }),
  });
  const data = (await res.json()) as { access_token?: string; error?: string };
  if (!data.access_token) return page('error', { message: data.error || 'no token' }, url.origin);
  return page('success', { token: data.access_token, provider: 'github' }, url.origin);
};
