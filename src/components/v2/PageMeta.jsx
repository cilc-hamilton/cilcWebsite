import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import {
  defaultImage,
  organization,
  siteName,
  siteUrl,
} from "../../data/v2/seo";

// Finds (or creates) a <meta>/<link> in <head> and sets its value.
// Returns a function that puts back what was there before.
const upsertTag = (tag, keyAttr, key, valueAttr, value) => {
  let el = document.head.querySelector(`${tag}[${keyAttr}="${key}"]`);
  const isNew = !el;
  if (isNew) {
    el = document.createElement(tag);
    el.setAttribute(keyAttr, key);
    document.head.appendChild(el);
  }
  const previous = el.getAttribute(valueAttr);
  el.setAttribute(valueAttr, value);
  return () => (isNew ? el.remove() : el.setAttribute(valueAttr, previous));
};

// React 18 can't render into <head>, so each page sets its title, description,
// canonical URL, Open Graph / Twitter tags and JSON-LD here.
// Leave out `title` on the home page to use the site name on its own.
const PageMeta = ({ title, description, image = defaultImage }) => {
  const { pathname } = useLocation();

  useEffect(() => {
    const fullTitle = title ? `${title} | ${siteName}` : siteName;
    // the canonical URL follows the route, so it updates when /v2 is dropped
    const path = pathname === "/" ? "/" : pathname.replace(/\/$/, "");
    const url = `${siteUrl}${path}`;

    const previousTitle = document.title;
    document.title = fullTitle;

    const meta = (name, content) =>
      upsertTag("meta", "name", name, "content", content);
    const og = (property, content) =>
      upsertTag("meta", "property", property, "content", content);

    const restores = [
      meta("description", description),
      upsertTag("link", "rel", "canonical", "href", url),
      og("og:type", "website"),
      og("og:site_name", siteName),
      og("og:locale", "en_CA"),
      og("og:title", fullTitle),
      og("og:description", description),
      og("og:url", url),
      og("og:image", image.url),
      og("og:image:width", String(image.width)),
      og("og:image:height", String(image.height)),
      og("og:image:alt", image.alt),
      meta("twitter:card", "summary_large_image"),
      meta("twitter:site", "@CILC_HamOnt"),
      meta("twitter:title", fullTitle),
      meta("twitter:description", description),
      meta("twitter:image", image.url),
      meta("twitter:image:alt", image.alt),
    ];

    const jsonLd = document.createElement("script");
    jsonLd.type = "application/ld+json";
    jsonLd.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@graph": [
        organization,
        {
          "@type": "WebSite",
          "@id": `${siteUrl}/#website`,
          url: `${siteUrl}/`,
          name: siteName,
          inLanguage: "en-CA",
          publisher: { "@id": organization["@id"] },
        },
        {
          "@type": "WebPage",
          "@id": url,
          url,
          name: fullTitle,
          description,
          inLanguage: "en-CA",
          isPartOf: { "@id": `${siteUrl}/#website` },
          about: { "@id": organization["@id"] },
          primaryImageOfPage: { "@type": "ImageObject", url: image.url },
        },
      ],
    });
    document.head.appendChild(jsonLd);

    return () => {
      document.title = previousTitle;
      restores.forEach((restore) => restore());
      jsonLd.remove();
    };
  }, [title, description, image, pathname]);

  return null;
};

export default PageMeta;
