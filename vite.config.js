import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import fs from "node:fs";
import path from "node:path";

function previewPrerenderedPlugin() {
  return {
    name: "preview-prerendered-single-page",
    configurePreviewServer(server) {
      const distDir = path.resolve(process.cwd(), "dist");
      server.middlewares.use((req, res, next) => {
        if (!req.url || (req.method !== "GET" && req.method !== "HEAD")) {
          return next();
        }
        const pathname = req.url.split("?")[0];
        if (pathname === "/" || pathname === "/index.html") {
          const indexHtml = path.join(distDir, "index.html");
          if (fs.existsSync(indexHtml)) {
            res.setHeader("Content-Type", "text/html; charset=utf-8");
            res.end(fs.readFileSync(indexHtml, "utf8"));
            return;
          }
          return next();
        }

        const directFile = path.join(distDir, pathname.replace(/^\/+/, ""));
        if (fs.existsSync(directFile) && fs.statSync(directFile).isFile()) {
          return next();
        }

        const notFoundFile = path.join(distDir, "404.html");
        if (fs.existsSync(notFoundFile)) {
          res.statusCode = 404;
          res.setHeader("Content-Type", "text/html; charset=utf-8");
          res.end(fs.readFileSync(notFoundFile, "utf8"));
          return;
        }
        return next();
      });
    },
  };
}

export default defineConfig({
  base: "/",
  plugins: [react(), tailwindcss(), previewPrerenderedPlugin()],
});
