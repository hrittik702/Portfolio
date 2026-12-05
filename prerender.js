import { build } from "vite";
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { getAllPrerenderRoutes } from "./src/routes/seo.js";

const ROOT_DIR = process.cwd();
const DIST_DIR = path.resolve(ROOT_DIR, "dist");
const SSR_OUT_DIR = path.resolve(ROOT_DIR, ".ssr-tmp");

async function main() {
  const templatePath = path.join(DIST_DIR, "index.html");
  if (!fs.existsSync(templatePath)) {
    throw new Error("dist/index.html missing. Run vite build before prerender.");
  }

  const templateHtml = fs.readFileSync(templatePath, "utf8");

  await build({
    build: {
      ssr: "src/entry-server.jsx",
      outDir: ".ssr-tmp",
      emptyOutDir: true,
      rollupOptions: {
        output: {
          entryFileNames: "entry-server.mjs",
        },
      },
    },
    logLevel: "silent",
  });

  const ssrEntryPath = path.join(SSR_OUT_DIR, "entry-server.mjs");
  const { render } = await import(pathToFileURL(ssrEntryPath).href);

  const routes = getAllPrerenderRoutes();
  const buildDate = new Date().toISOString().split("T")[0];

  for (const route of [...routes, "/404"]) {
    const { appHtml, headHtml } = render(route);
    const html = templateHtml
      .replace("<!--app-head-->", headHtml)
      .replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);

    const targetPath =
      route === "/"
        ? path.join(DIST_DIR, "index.html")
        : path.join(DIST_DIR, "404.html");

    fs.mkdirSync(path.dirname(targetPath), { recursive: true });
    fs.writeFileSync(targetPath, html, "utf8");
  }

  const sitemapEntries = routes
    .map(
      (route) => `  <url>
    <loc>https://portfolio-hrittik.vercel.app${route}</loc>
    <lastmod>${buildDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>`,
    )
    .join("\n");

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapEntries}
</urlset>
`;
  fs.writeFileSync(path.join(DIST_DIR, "sitemap.xml"), sitemapXml, "utf8");

  const robotsTxt = `User-agent: *
Allow: /

Sitemap: https://portfolio-hrittik.vercel.app/sitemap.xml
`;
  fs.writeFileSync(path.join(DIST_DIR, "robots.txt"), robotsTxt, "utf8");

  console.log("Prerendered single-page index.html + 404.html + sitemap.xml + robots.txt cleanly.");
}

main()
  .catch((err) => {
    console.error("Prerender failed:", err);
    process.exitCode = 1;
  })
  .finally(() => {
    fs.rmSync(SSR_OUT_DIR, { recursive: true, force: true });
  });
