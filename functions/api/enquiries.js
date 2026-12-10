import { jsonResponse, verifyAdminRequest } from "./_auth.js";

export async function onRequestGet({ request, env }) {
  if (!env.DB) {
    return jsonResponse({ ok: false, message: "D1 DB binding missing." }, 500);
  }

  const session = await verifyAdminRequest(request, env);
  if (!session) {
    return jsonResponse({ ok: false, message: "Unauthorized." }, 401);
  }

  const { results } = await env.DB.prepare(
    "SELECT id, name, email, phone, message, source, created_at AS receivedAt FROM enquiries ORDER BY created_at DESC LIMIT 200"
  ).all();

  return jsonResponse({ ok: true, enquiries: results || [] });
}

export async function onRequestPost({ request, env }) {
  if (!env.DB) {
    return jsonResponse({ ok: false, message: "D1 DB binding missing." }, 500);
  }

  let body = {};
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ ok: false, message: "Invalid JSON body." }, 400);
  }

  const name = String(body.name || "").trim().slice(0, 120);
  const email = String(body.email || "").trim().slice(0, 160);
  const phone = String(body.phone || "").trim().slice(0, 50);
  const message = String(body.message || "").trim().slice(0, 4000);
  const source = String(body.source || "Website").trim().slice(0, 120);

  if (!name || !email || !message) {
    return jsonResponse(
      { ok: false, message: "Name, email, and message are required." },
      400
    );
  }

  const id = `enq-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
  const createdAt = new Date().toISOString();

  await env.DB.prepare(
    "INSERT INTO enquiries (id, name, email, phone, message, source, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)"
  )
    .bind(id, name, email, phone, message, source, createdAt)
    .run();

  return jsonResponse(
    {
      ok: true,
      enquiry: { id, name, email, phone, message, source, receivedAt: createdAt },
    },
    201
  );
}

export async function onRequestDelete({ request, env }) {
  if (!env.DB) {
    return jsonResponse({ ok: false, message: "D1 DB binding missing." }, 500);
  }

  const session = await verifyAdminRequest(request, env);
  if (!session) {
    return jsonResponse({ ok: false, message: "Unauthorized." }, 401);
  }

  const url = new URL(request.url);
  const id = url.searchParams.get("id");
  if (!id) {
    return jsonResponse({ ok: false, message: "Missing enquiry id." }, 400);
  }

  await env.DB.prepare("DELETE FROM enquiries WHERE id = ?").bind(id).run();
  return jsonResponse({ ok: true });
}