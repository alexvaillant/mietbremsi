import { defineConfig } from "vite";
import webExtension from "vite-plugin-web-extension";

export default defineConfig({
  root: "src",
  plugins: [
    webExtension({
      manifest: "manifest.json",
    }),
  ],
  publicDir: "../public",
});