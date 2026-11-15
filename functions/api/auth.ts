// Cloudflare Pages Function: GET /api/auth -> ส่งผู้ใช้ไปล็อกอิน GitHub (ใช้กับ Decap CMS)
// ตั้งใน Cloudflare Pages > Settings > Environment variables: GITHUB_CLIENT_ID, GITHUB_CLIENT_SECRET (Secret)
interface Env { GITHUB_CLIENT_ID?: string }

export const onRequestGet = async ({ request, env }: { request: Request; env: Env }): Promise<Response> => {
  if (!env.GITHUB_CLIENT_ID) return new Response('Missing GITHUB_CLIENT_ID', { status: 500 });
  const url = new URL(request.url);
  const state = crypto.randomUUID();
  const gh = new URL('https://github.com/login/oauth/authorize');
  gh.searchParams.set('client_id', env.GITHUB_CLIENT_ID);
  gh.searchParams.set('redirect_uri', `${url.origin}/api/callback`);
  gh.searchParams.set('scope', url.searchParams.get('scope') || 'repo');
  gh.searchParams.set('state', state);
  return new Response(null, {
    status: 302,
    headers: { Location: gh.toString(), 'Set-Cookie': `oauth_state=${state}; HttpOnly; Secure; SameSite=Lax; Path=/api; Max-Age=600` },
  });
};
