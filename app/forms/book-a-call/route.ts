/* Saves a Book-a-call lead. The browser posts here (same origin) and the server
   passes it on, because the API only accepts browser calls from a few domains:
   posted directly, every submit from a vercel.app address was refused.

   The status is passed through: the form opens the calendar only on 2xx.
   On success the API's answer to "does this person still need an account?" is
   passed back too (nothing else from the reply). */

/* LIVE for every environment for now (there is no working staging host), so test
   submissions create real leads. Override with NEXT_PUBLIC_SM_API_HOST (inlined
   at build time: redeploy after a change). */
const API_HOST = (process.env.NEXT_PUBLIC_SM_API_HOST || "https://api.bystadium.com").replace(/\/+$/, "");

const MAX_BODY = 30_000; // above what the form fields can hold
const TIMEOUT_MS = 18_000; // under the form's own 20s, so it gets an answer

/* Failures to connect: the lead never left, so sending it again can't duplicate it. */
const NEVER_SENT = ["ENOTFOUND", "EAI_AGAIN", "ECONNREFUSED", "ENETUNREACH", "EHOSTUNREACH", "ETIMEDOUT", "UND_ERR_CONNECT_TIMEOUT"];
const errorCode = (err: unknown) => (err as { cause?: { code?: string } })?.cause?.code ?? "";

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

  const signal = AbortSignal.timeout(TIMEOUT_MS); // shared by both attempts
  const send = () =>
    fetch(`${API_HOST}/api/v1/ams/users/query`, {
      method: "POST",
      headers,
      body,
      redirect: "manual", // a followed redirect could pass for a saved lead
      signal,
    });

  try {
    const res = await send().catch((err) => {
      if (!NEVER_SENT.includes(errorCode(err))) throw err;
      console.warn("Book a call API not reached, trying once more:", errorCode(err));
      return send();
    });
    // The API names the field it rejected (no submitted values): keep it in the logs
    if (!res.ok) console.error("Book a call API answered", res.status, (await res.text()).slice(0, 300));
    if (!res.ok) return new Response(null, { status: 502 });
    const reply = await res.json().catch(() => null);
    const signupRequired = reply?.signup_required ?? reply?.signupRequired;
    return Response.json(typeof signupRequired === "boolean" ? { signupRequired } : {});
  } catch (err) {
    console.error("Book a call API unreachable:", errorCode(err), err);
    return new Response(null, { status: 502 });
  }
}
