import { useEffect } from "react";
import { COMPANY } from "../data/company";

function setMetaTag(attrName, attrValue, content) {
  if (!content) return;
  let tag = document.head.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attrName, attrValue);
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", content);
}

export default function SeoHead({
  title,
  description,
  path = "/",
  ogType = "website",
  schema = null,
}) {
  useEffect(() => {
    const fullTitle = title
      ? `${title} | ${COMPANY.name}`
      : `${COMPANY.name} | Software, Web Development & AI Solutions`;
    const metaDesc =
      description ||
      "Digital Bhera transforms your ideas into products — Website Development, Web Design, Mobile Apps, Digital Marketing, and AI/ML & Data Analysis.";
    const canonicalUrl = `${COMPANY.domain}${path === "/" ? "" : path}`;

    document.title = fullTitle;

    setMetaTag("name", "description", metaDesc);
    setMetaTag("property", "og:title", fullTitle);
    setMetaTag("property", "og:description", metaDesc);
    setMetaTag("property", "og:type", ogType);
    setMetaTag("property", "og:url", canonicalUrl);
    setMetaTag("property", "og:site_name", COMPANY.name);
    setMetaTag("name", "twitter:title", fullTitle);
    setMetaTag("name", "twitter:description", metaDesc);

    // Canonical URL
    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", canonicalUrl);

    // Organization JSON-LD + Page-specific JSON-LD
    const orgSchema = {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: COMPANY.name,
      url: COMPANY.domain,
      logo: `${COMPANY.domain}/favicon.svg`,
      email: COMPANY.contact.primaryEmail,
      telephone: COMPANY.contact.primaryPhone,
      address: {
        "@type": "PostalAddress",
        streetAddress: COMPANY.address.line1,
        addressLocality: COMPANY.address.city,
        addressRegion: COMPANY.address.province,
        addressCountry: "PK",
      },
      sameAs: [
        COMPANY.socials.facebook,
        COMPANY.socials.linkedin,
        COMPANY.socials.github,
        COMPANY.socials.instagram,
      ],
    };

    const existingScripts = document.head.querySelectorAll(
      'script[data-db-schema="true"]'
    );
    existingScripts.forEach((el) => el.remove());

    const payloads = [orgSchema];
    if (schema) {
      if (Array.isArray(schema)) {
        payloads.push(...schema);
      } else {
        payloads.push(schema);
      }
    }

    payloads.forEach((item) => {
      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.setAttribute("data-db-schema", "true");
      script.textContent = JSON.stringify(item);
      document.head.appendChild(script);
    });
  }, [title, description, path, ogType, schema]);

  return null;
}