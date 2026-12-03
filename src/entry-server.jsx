import { StrictMode, createElement } from "react";
import { renderToString } from "react-dom/server";
import App from "./App.jsx";
import { preloadRouteModule, resolvedPages } from "./routes/lazyPages.js";
import { getRouteSeo } from "./routes/seo.js";

export async function initSsrPages() {
  await Promise.all([
    preloadRouteModule("/projects"),
    preloadRouteModule("/projects/connect-karo"),
    preloadRouteModule("/research"),
    preloadRouteModule("/research/air-pollution-timeseries-imputation"),
    preloadRouteModule("/about"),
    preloadRouteModule("/resume"),
    preloadRouteModule("/404"),
  ]);
}

function escapeAttr(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export function render(url) {
  const seo = getRouteSeo(url);
  const rawHtml = renderToString(
    createElement(
      StrictMode,
      null,
      createElement(App, { ssrPath: url, ssrPages: resolvedPages }),
    ),
  );

  const preloadMatches = rawHtml.match(/<link rel="preload"[^>]*\/>/g) || [];
  const appHtml = rawHtml.replace(/<link rel="preload"[^>]*\/>/g, "");

  const preloadHead =
    url === "/"
      ? '<link rel="preload" as="image" href="/Assets/profile.webp" fetchpriority="high" />'
      : preloadMatches.join("\n    ");

  const headLines = [
    `<title>${escapeAttr(seo.title)}</title>`,
    `<meta name="description" content="${escapeAttr(seo.description)}" />`,
    `<meta name="robots" content="${escapeAttr(seo.robots)}" />`,
    `<link rel="canonical" href="${escapeAttr(seo.canonical)}" />`,
    `<meta property="og:type" content="${escapeAttr(seo.ogType)}" />`,
    `<meta property="og:site_name" content="Hrittik Maurya" />`,
    `<meta property="og:title" content="${escapeAttr(seo.title)}" />`,
    `<meta property="og:description" content="${escapeAttr(seo.description)}" />`,
    `<meta property="og:url" content="${escapeAttr(seo.canonical)}" />`,
    `<meta property="og:image" content="${escapeAttr(seo.ogImage)}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeAttr(seo.title)}" />`,
    `<meta name="twitter:description" content="${escapeAttr(seo.description)}" />`,
    `<meta name="twitter:image" content="${escapeAttr(seo.ogImage)}" />`,
  ];

  if (preloadHead) {
    headLines.push(preloadHead);
  }

  if (seo.jsonLd) {
    headLines.push(
      `<script type="application/ld+json">${JSON.stringify(seo.jsonLd)}</script>`,
    );
  }

  return {
    appHtml,
    headHtml: headLines.join("\n    "),
    seo,
  };
}
