import {
  clearSessionCookie,
  createSessionCookie,
  jsonResponse,
  sha256Hex,
  verifyAdminRequest,
} from "./_auth.js";

const MAX_ATTEMPTS = 5;
const LOCK_DURATION_MS = 5 * 60 * 1000;

async function getSetting(db, key) {
  const row = await db
    .prepare("SELECT value FROM admin_settings WHERE key = ?")
    .bind(key)
    .first();
  return row ? row.value : null;
}

async function setSetting(db, key, value) {
  await db
    .prepare(
      "INSERT INTO admin_settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value"
    )
    .bind(key, String(value))
    .run();
}

export async function onRequestGet({ request, env }) {
  const session = await verifyAdminRequest(request, env);
  return jsonResponse({
    authenticated: Boolean(session),
    email: session?.email || null,
  });
}

export async function onRequestDelete({ request }) {
  const isHttps = request.url.startsWith("https://");
  return jsonResponse(
    { ok: true },
    200,
    { "Set-Cookie": clearSessionCookie(isHttps) }
  );
}

export async function onRequestPost({ request, env }) {
  if (!env.DB) {
    return jsonResponse(
      { ok: false, message: "Cloudflare D1 database binding (DB) is not configured." },
      500
    );
  }

  const isHttps = request.url.startsWith("https://");
  let body = {};
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ ok: false, message: "Invalid JSON body." }, 400);
  }

  const adminEmail = (env.ADMIN_EMAIL || "admin@digitalbhera.com").toLowerCase();
  const defaultPassword = env.ADMIN_PASSWORD || "DigitalBhera@2026";
  const storedHash = await getSetting(env.DB, "password_hash");
  const expectedHash = storedHash || (await sha256Hex(defaultPassword));

  // Action 1: Update Admin Password (requires active admin session)
  if (body.action === "change-password") {
    const session = await verifyAdminRequest(request, env);
    if (!session) {
      return jsonResponse({ ok: false, message: "Unauthorized." }, 401);
    }

    const currentHash = await sha256Hex(body.currentPassword || "");
    if (currentHash !== expectedHash) {
      return jsonResponse(
        { ok: false, message: "Current password is incorrect." },
        400
      );
    }
    if (!body.newPassword || body.newPassword.length < 8) {
      return jsonResponse(
        { ok: false, message: "New password must be at least 8 characters." },
        400
      );
    }

    const newHash = await sha256Hex(body.newPassword);
    await setSetting(env.DB, "password_hash", newHash);
    return jsonResponse({
      ok: true,
      message: "Admin password updated securely in Cloudflare D1!",
    });
  }

  // Action 2: Admin Login with Server-Side Brute-Force Lockout
  const lockRaw = await getSetting(env.DB, "login_lock");
  const lock = lockRaw ? JSON.parse(lockRaw) : { attempts: 0, until: 0 };
  const now = Date.now();

  if (lock.until && now < lock.until) {
    const minsLeft = Math.ceil((lock.until - now) / 60000);
    return jsonResponse(
      {
        ok: false,
        message: `Too many failed attempts. Locked for ${minsLeft} minute(s).`,
      },
      429
    );
  }

  const inputEmail = String(body.email || "").trim().toLowerCase();
  const inputHash = await sha256Hex(body.password || "");

  if (inputEmail === adminEmail && inputHash === expectedHash) {
    await setSetting(
      env.DB,
      "login_lock",
      JSON.stringify({ attempts: 0, until: 0 })
    );
    const cookie = await createSessionCookie(adminEmail, env, isHttps);
    return jsonResponse(
      { ok: true, message: "Signed in securely." },
      200,
      { "Set-Cookie": cookie }
    );
  }

  const nextAttempts = (lock.attempts || 0) + 1;
  if (nextAttempts >= MAX_ATTEMPTS) {
    await setSetting(
      env.DB,
      "login_lock",
      JSON.stringify({ attempts: 0, until: now + LOCK_DURATION_MS })
    );
    return jsonResponse(
      {
        ok: false,
        message: "Too many failed attempts. Login locked for 5 minutes.",
      },
      429
    );
  }

  await setSetting(
    env.DB,
    "login_lock",
    JSON.stringify({ attempts: nextAttempts, until: 0 })
  );
  return jsonResponse(
    {
      ok: false,
      message: `Invalid email or password (${MAX_ATTEMPTS - nextAttempts} attempts remaining).`,
    },
    401
  );
}