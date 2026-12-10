/**
 * Sanitizes blog HTML before rendering to block XSS, malicious script tags,
 * hidden spam iframes, and inline event handlers.
 */
export function sanitizeHtml(dirtyHtml = "") {
  if (!dirtyHtml || typeof window === "undefined") return "";

  const parser = new DOMParser();
  const doc = parser.parseFromString(dirtyHtml, "text/html");

  // Remove dangerous tags completely
  const blockedTags = [
    "script",
    "iframe",
    "object",
    "embed",
    "form",
    "input",
    "button",
    "textarea",
    "meta",
    "link",
    "style",
    "base",
  ];
  blockedTags.forEach((tag) => {
    doc.body.querySelectorAll(tag).forEach((el) => el.remove());
  });

  // Clean dangerous attributes from all remaining elements
  const allNodes = doc.body.querySelectorAll("*");
  allNodes.forEach((el) => {
    Array.from(el.attributes).forEach((attr) => {
      const name = attr.name.toLowerCase();
      const val = (attr.value || "").trim().toLowerCase();

      // Remove inline JS handlers like onclick, onerror, onload
      if (name.startsWith("on")) {
        el.removeAttribute(attr.name);
        return;
      }

      // Block javascript: or vbscript: URLs
      if (
        (name === "href" || name === "src" || name === "xlink:href") &&
        (val.startsWith("javascript:") || val.startsWith("vbscript:"))
      ) {
        el.removeAttribute(attr.name);
      }
    });

    // Enforce safe external links
    if (el.tagName === "A" && el.getAttribute("target") === "_blank") {
      el.setAttribute("rel", "noopener noreferrer");
    }
  });

  return doc.body.innerHTML;
}

/**
 * Hashes a string with SHA-256 using Web Crypto API (with clean fallback).
 */
export async function sha256Hex(text) {
  if (typeof crypto !== "undefined" && crypto.subtle) {
    const data = new TextEncoder().encode(text);
    const hashBuffer = await crypto.subtle.digest("SHA-256", data);
    return Array.from(new Uint8Array(hashBuffer))
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");
  }
  // Simple fallback if Web Crypto is unavailable on non-HTTPS LAN IP
  let hash = 0;
  for (let i = 0; i < text.length; i++) {
    hash = (hash << 5) - hash + text.charCodeAt(i);
    hash |= 0;
  }
  return `fb-${Math.abs(hash).toString(16)}`;
}