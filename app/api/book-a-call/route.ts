/* Saves a Book-a-call lead. The browser posts here (same origin) and the server
   passes it on, because the API only accepts browser calls from a few domains:
   posted directly, every submit from a vercel.app address was refused.

   The status is passed through: the form opens the calendar only on 2xx. */

/* LIVE for every environment for now (there is no working staging host), so test
   submissions create real leads. Override with NEXT_PUBLIC_SM_API_HOST (inlined
   at build time: redeploy after a change). */
const API_HOST = (process.env.NEXT_PUBLIC_SM_API_HOST || "https://api.snackmagic.com").replace(/\/+$/, "");

const MAX_BODY = 20_000;
const TIMEOUT_MS = 18_000; // under the form's own 20s, so it gets an answer

export async function POST(request: Request) {
  // JSON only: another site's plain HTML form can't post here
  if (!request.headers.get("content-type")?.startsWith("application/json")) {
    return new Response(null, { status: 415 });
  }
  const body = await request.text();
  if (body.length > MAX_BODY) return new Response(null, { status: 413 });

  const headers: Record<string, string> = { "Content-Type": "application/json" };
  // The visitor's address and browser, not this server's. Cookies are not forwarded.
  for (const name of ["x-forwarded-for", "user-agent"]) {
    const value = request.headers.get(name);
    if (value) headers[name] = value;
  }

  try {
    const res = await fetch(`${API_HOST}/api/v1/ams/users/query`, {
      method: "POST",
      headers,
      body,
      redirect: "manual", // a followed redirect could pass for a saved lead
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!res.ok) console.error("Book a call API answered", res.status);
    return new Response(null, { status: res.ok ? 200 : 502 });
  } catch (err) {
    console.error("Book a call API unreachable:", err);
    return new Response(null, { status: 502 });
  }
}
