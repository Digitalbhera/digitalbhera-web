import { jsonResponse, verifyAdminRequest } from "./_auth.js";

const ALLOWED_KEYS = new Set([
  "posts",
  "blogCategories",
  "projects",
  "portfolioCategories",
  "navMenus",
  "serviceCategories",
  "services",
  "scripts",
]);

export async function onRequestGet({ request, env }) {
  if (!env.DB) {
    return jsonResponse({ ok: false, message: "D1 DB binding missing." }, 500);
  }

  const session = await verifyAdminRequest(request, env);
  const { results } = await env.DB.prepare(
    "SELECT key, value FROM cms_collections"
  ).all();

  const data = {};
  for (const row of results || []) {
    if (!ALLOWED_KEYS.has(row.key)) continue;
    try {
      data[row.key] = JSON.parse(row.value);
    } catch {
      // Skip malformed row safely
    }
  }

  // Never expose unpublished drafts to non-admin public visitors
  if (!session && Array.isArray(data.posts)) {
    data.posts = data.posts.filter((p) => p.status !== "draft");
  }

  return new Response(
    JSON.stringify({ ok: true, isAdmin: Boolean(session), data }),
    {
      status: 200,
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "Cache-Control": session
          ? "no-store"
          : "public, max-age=15, stale-while-revalidate=60",
      },
    }
  );
}

export async function onRequestPut({ request, env }) {
  if (!env.DB) {
    return jsonResponse({ ok: false, message: "D1 DB binding missing." }, 500);
  }

  const session = await verifyAdminRequest(request, env);
  if (!session) {
    return jsonResponse({ ok: false, message: "Admin authentication required." }, 401);
  }

  let body = {};
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ ok: false, message: "Invalid JSON payload." }, 400);
  }

  const entries = body.collections && typeof body.collections === "object"
    ? Object.entries(body.collections)
    : body.key
    ? [[body.key, body.value]]
    : [];

  const validEntries = entries.filter(([k]) => ALLOWED_KEYS.has(k));
  if (validEntries.length === 0) {
    return jsonResponse({ ok: false, message: "No valid CMS collection keys." }, 400);
  }

  const now = new Date().toISOString();
  const statements = validEntries.map(([key, value]) =>
    env.DB.prepare(
      "INSERT INTO cms_collections (key, value, updated_at) VALUES (?, ?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at"
    ).bind(key, JSON.stringify(value), now)
  );

  await env.DB.batch(statements);
  return jsonResponse({ ok: true, updated: validEntries.map(([k]) => k) });
}