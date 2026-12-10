export async function onRequestGet({ params, env }) {
  if (!env.MEDIA_BUCKET) {
    return new Response("R2 storage not configured", { status: 500 });
  }

  const segments = Array.isArray(params.key)
    ? params.key
    : params.key
    ? [params.key]
    : [];
  const objectKey = segments.join("/");

  if (!objectKey || objectKey.includes("..")) {
    return new Response("Invalid media path", { status: 400 });
  }

  const object = await env.MEDIA_BUCKET.get(objectKey);
  if (!object) {
    return new Response("Image not found", { status: 404 });
  }

  const headers = new Headers();
  object.writeHttpMetadata(headers);
  headers.set("etag", object.httpEtag);
  headers.set("Cache-Control", "public, max-age=31536000, immutable");
  headers.set("X-Content-Type-Options", "nosniff");

  return new Response(object.body, { headers });
}