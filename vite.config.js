import { createServer, defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { createElement } from "react";
import { renderToString } from "react-dom/server";

// Render the same React tree once per production build. No server runs on Vercel.
const prerender = {
  name: "prerender-portfolio",
  apply: "build",
  async transformIndexHtml(html) {
    const vite = await createServer({
      configFile: false,
      appType: "custom",
      server: { middlewareMode: true, hmr: false, watch: null },
      optimizeDeps: { noDiscovery: true },
      esbuild: { jsx: "automatic" },
    });
    try {
      const { default: App } = await vite.ssrLoadModule("/src/App.jsx");
      const markup = renderToString(createElement(App));
      return html.replace('<div id="root"></div>', () => `<div id="root">${markup}</div>`);
    } finally {
      await vite.close();
    }
  },
};

export default defineConfig({
  plugins: [react(), prerender],
  server: {
    historyApiFallback: true,
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          "react-vendor": ["react", "react-dom"],
        },
      },
    },
    chunkSizeWarningLimit: 1000,
    minify: "esbuild",
    target: "esnext",
  },
});
