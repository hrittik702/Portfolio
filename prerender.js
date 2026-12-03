import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { build } from "vite";
import { SITE_URL, getAllPrerenderRoutes } from "./src/routes/seo.js";

const ssrOutDir = path.resolve("dist-ssr");

await build({
  logLevel: "warn",
  build: {
    ssr: "src/entry-server.jsx",
    outDir: ssrOutDir,
    emptyOutDir: true,
  },
});

try {
  const template = await readFile("dist/index.html", "utf8");
  if (!template.includes("<!--app-head-->")) {
    throw new Error("Missing <!--app-head--> marker in dist/index.html");
  }
  if (!template.includes('<div id="root"></div>')) {
    throw new Error('Missing <div id="root"></div> marker in dist/index.html');
  }

  const serverEntryUrl = pathToFileURL(
    path.join(ssrOutDir, "entry-server.js"),
  ).href;
  const { initSsrPages, render } = await import(serverEntryUrl);
  await initSsrPages();

  const routes = getAllPrerenderRoutes();

  for (const route of routes) {
    const { appHtml, headHtml } = render(route);
    const pageHtml = template
      .replace("<!--app-head-->", () => headHtml)
      .replace('<div id="root"></div>', () => `<div id="root">${appHtml}</div>`);

    const outPath =
      route === "/"
        ? path.join("dist", "index.html")
        : route === "/404"
          ? path.join("dist", "404.html")
          : path.join("dist", route.slice(1), "index.html");

    await mkdir(path.dirname(outPath), { recursive: true });
    await writeFile(outPath, pageHtml, "utf8");
  }

  // Generate sitemap.xml (excluding /404) and robots.txt
  const indexableRoutes = routes.filter((r) => r !== "/404");
  const today = new Date().toISOString().split("T")[0];
  const sitemapXml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...indexableRoutes.map((route) => {
      const loc = route === "/" ? `${SITE_URL}/` : `${SITE_URL}${route}`;
      const priority =
        route === "/"
          ? "1.0"
          : route === "/projects" || route === "/resume"
            ? "0.9"
            : "0.8";
      return `  <url><loc>${loc}</loc><lastmod>${today}</lastmod><priority>${priority}</priority></url>`;
    }),
    "</urlset>",
    "",
  ].join("\n");

  const robotsTxt = [
    "User-agent: *",
    "Allow: /",
    "",
    `Sitemap: ${SITE_URL}/sitemap.xml`,
    "",
  ].join("\n");

  await writeFile(path.join("dist", "sitemap.xml"), sitemapXml, "utf8");
  await writeFile(path.join("dist", "robots.txt"), robotsTxt, "utf8");

  console.log(
    `Prerendered ${routes.length} routes + sitemap.xml + robots.txt cleanly.`,
  );
} finally {
  await rm(ssrOutDir, { recursive: true, force: true });
}
