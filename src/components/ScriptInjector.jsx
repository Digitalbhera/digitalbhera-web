import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useCms } from "../context/CmsContext";

function injectMarkup(htmlString, targetContainer, markerAttr) {
  // Remove previously injected nodes from this slot
  document
    .querySelectorAll(`[${markerAttr}="true"]`)
    .forEach((node) => node.remove());

  if (!htmlString || !htmlString.trim()) return;

  const template = document.createElement("template");
  template.innerHTML = htmlString.trim();

  Array.from(template.content.childNodes).forEach((node) => {
    if (node.nodeType !== Node.ELEMENT_NODE) return;

    if (node.tagName === "SCRIPT") {
      // Recreate <script> so the browser actually executes it
      const script = document.createElement("script");
      Array.from(node.attributes).forEach((attr) => {
        script.setAttribute(attr.name, attr.value);
      });
      if (node.textContent) {
        script.textContent = node.textContent;
      }
      script.setAttribute(markerAttr, "true");
      targetContainer.appendChild(script);
    } else {
      const cloned = node.cloneNode(true);
      cloned.setAttribute(markerAttr, "true");
      targetContainer.appendChild(cloned);
    }
  });
}

export default function ScriptInjector() {
  const { cms } = useCms();
  const { pathname } = useLocation();
  const isAdminRoute = pathname.startsWith("/admin");

  const headCode = cms.scripts?.headCode || "";
  const footerCode = cms.scripts?.footerCode || "";
  const enabled = cms.scripts?.enabled !== false;

  useEffect(() => {
    if (isAdminRoute || !enabled) {
      document
        .querySelectorAll('[data-db-head-script="true"], [data-db-footer-script="true"]')
        .forEach((n) => n.remove());
      return;
    }

    injectMarkup(headCode, document.head, "data-db-head-script");
    injectMarkup(footerCode, document.body, "data-db-footer-script");

    return () => {
      document
        .querySelectorAll('[data-db-head-script="true"], [data-db-footer-script="true"]')
        .forEach((n) => n.remove());
    };
  }, [headCode, footerCode, enabled, isAdminRoute]);

  return null;
}