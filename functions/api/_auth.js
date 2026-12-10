const COOKIE_NAME = "db_admin_session";
const SESSION_TTL_SEC = 60 * 60 * 24 * 7; // 7 days

export function jsonResponse(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      ...extraHeaders,
    },
  });
}

export async function sha256Hex(text) {
  const bytes = new TextEncoder().encode(String(text));
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function getSecret(env) {
  return env.SESSION_SECRET || "digitalbhera-change-this-secret-in-cloudflare-env";
}

async function hmacSign(payload, secret) {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sig = await crypto.subtle.sign(
    "HMAC",
    key,
    new TextEncoder().encode(payload)
  );
  return Array.from(new Uint8Array(sig))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export async function createSessionCookie(email, env, isHttps = true) {
  const exp = Math.floor(Date.now() / 1000) + SESSION_TTL_SEC;
  const payload = btoa(JSON.stringify({ email, exp }));
  const sig = await hmacSign(payload, getSecret(env));
  const token = `${payload}.${sig}`;

  const parts = [
    `${COOKIE_NAME}=${token}`,
    "Path=/",
    "HttpOnly",
    "SameSite=Lax",
    `Max-Age=${SESSION_TTL_SEC}`,
  ];
  if (isHttps) parts.push("Secure");
  return parts.join("; ");
}

export function clearSessionCookie(isHttps = true) {
  const parts = [
    `${COOKIE_NAME}=`,
    "Path=/",
    "HttpOnly",
    "SameSite=Lax",
    "Max-Age=0",
  ];
  if (isHttps) parts.push("Secure");
  return parts.join("; ");
}

function parseCookies(cookieHeader = "") {
  const out = {};
  cookieHeader.split(";").forEach((part) => {
    const idx = part.indexOf("=");
    if (idx > -1) {
      const k = part.slice(0, idx).trim();
      const v = part.slice(idx + 1).trim();
      out[k] = v;
    }
  });
  return out;
}

export async function verifyAdminRequest(request, env) {
  try {
    const cookies = parseCookies(request.headers.get("Cookie") || "");
    const token = cookies[COOKIE_NAME];
    if (!token || !token.includes(".")) return null;

    const [payload, sig] = token.split(".");
    const expectedSig = await hmacSign(payload, getSecret(env));
    if (sig !== expectedSig) return null;

    const parsed = JSON.parse(atob(payload));
    if (!parsed?.exp || parsed.exp < Math.floor(Date.now() / 1000)) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}