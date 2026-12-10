import { jsonResponse, verifyAdminRequest } from "./_auth.js";

const ALLOWED_MIME = {
  "image/webp": "webp",
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/gif": "gif",
};

const MAX_BYTES = 5 * 1024 * 1024; // 5 MB max per image

export async function onRequestPost({ request, env }) {
  if (!env.MEDIA_BUCKET) {
    return jsonResponse(
      { ok: false, message: "Cloudflare R2 bucket binding (MEDIA_BUCKET) is not configured." },
      500
    );
  }

  const session = await verifyAdminRequest(request, env);
  if (!session) {
    return jsonResponse({ ok: false, message: "Admin login required to upload media." }, 401);
  }

  let formData;
  try {
    formData = await request.formData();
  } catch {
    return jsonResponse({ ok: false, message: "Invalid multipart form data." }, 400);
  }

  const file = formData.get("file");
  const folderRaw = String(formData.get("folder") || "blog").toLowerCase();
  const folder = ["blog", "portfolio", "general"].includes(folderRaw)
    ? folderRaw
    : "blog";

  if (!file || typeof file === "string") {
    return jsonResponse({ ok: false, message: "No image file provided." }, 400);
  }

  const ext = ALLOWED_MIME[file.type];
  if (!ext) {
    return jsonResponse(
      { ok: false, message: "Only WebP, JPG, PNG, and GIF images are allowed." },
      400
    );
  }

  if (file.size > MAX_BYTES) {
    return jsonResponse(
      { ok: false, message: "Image exceeds the 5 MB upload limit." },
      413
    );
  }

  const safeBase = String(file.name || "image")
    .replace(/\.[^.]+$/, "")
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 48) || "image";

  const uniqueSuffix = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
  const objectKey = `${folder}/${safeBase}-${uniqueSuffix}.${ext}`;

  const buffer = await file.arrayBuffer();
  await env.MEDIA_BUCKET.put(objectKey, buffer, {
    httpMetadata: {
      contentType: file.type,
      cacheControl: "public, max-age=31536000, immutable",
    },
  });

  // Uses custom R2 subdomain (e.g. https://media.digitalbhera.com) if configured,
  // otherwise serves immediately via /api/media/<key> with edge caching.
  const customBase = (env.R2_PUBLIC_URL || "").replace(/\/+$/, "");
  const publicUrl = customBase
    ? `${customBase}/${objectKey}`
    : `/api/media/${objectKey}`;

  return jsonResponse({ ok: true, key: objectKey, url: publicUrl }, 201);
}