import * as authApi from "./functions/api/auth.js";
import * as cmsApi from "./functions/api/cms.js";
import * as enquiriesApi from "./functions/api/enquiries.js";
import * as uploadApi from "./functions/api/upload.js";
import * as mediaApi from "./functions/api/media/[[key]].js";

function getHandler(mod, method) {
  const handlers = {
    GET: mod.onRequestGet,
    POST: mod.onRequestPost,
    PUT: mod.onRequestPut,
    DELETE: mod.onRequestDelete,
  };
  return handlers[method] || null;
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const { pathname } = url;

    if (pathname === "/api/auth") {
      const fn = getHandler(authApi, request.method);
      return fn
        ? fn({ request, env, ctx })
        : new Response("Method Not Allowed", { status: 405 });
    }

    if (pathname === "/api/cms") {
      const fn = getHandler(cmsApi, request.method);
      return fn
        ? fn({ request, env, ctx })
        : new Response("Method Not Allowed", { status: 405 });
    }

    if (pathname === "/api/enquiries") {
      const fn = getHandler(enquiriesApi, request.method);
      return fn
        ? fn({ request, env, ctx })
        : new Response("Method Not Allowed", { status: 405 });
    }

    if (pathname === "/api/upload") {
      const fn = getHandler(uploadApi, request.method);
      return fn
        ? fn({ request, env, ctx })
        : new Response("Method Not Allowed", { status: 405 });
    }

    if (pathname.startsWith("/api/media/")) {
      const key = decodeURIComponent(pathname.slice("/api/media/".length));
      const fn = getHandler(mediaApi, request.method);
      return fn
        ? fn({ request, env, ctx, params: { key: key.split("/") } })
        : new Response("Method Not Allowed", { status: 405 });
    }

    return env.ASSETS.fetch(request);
  },
};