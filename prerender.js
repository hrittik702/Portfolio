// Ship the complete portfolio as HTML so its content and links also work without JavaScript.
import { readFile, writeFile } from "node:fs/promises";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { createServer } from "vite";

const server = await createServer({
  server: { middlewareMode: true, hmr: false },
  appType: "custom",
});
try {
  const { default: App } = await server.ssrLoadModule("/src/App.jsx");
  const html = await readFile("dist/index.html", "utf8");
  const content = renderToString(createElement(App));
  await writeFile(
    "dist/index.html",
    html.replace(
      '<div id="root"></div>',
      () => '<div id="root">' + content + "</div>",
    ),
  );
} finally {
  await server.close();
}
