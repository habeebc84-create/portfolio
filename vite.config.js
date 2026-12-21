import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import certificates from "./src/unstop.json";

// The initial HTML remains usable if the browser cannot load the app bundle.
const certificateLinks = certificates
  .map(({ id, title }) => {
    const name = title
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;");
    return `<li><a href="https://unstop.com/certificate-preview/${encodeURIComponent(id)}">${name}</a></li>`;
  })
  .join("\n");

export default defineConfig({
  base: "./",
  plugins: [
    react(),
    {
      name: "certificate-links",
      transformIndexHtml(html) {
        return html.replace(
          "<!-- public-certificate-links -->",
          certificateLinks,
        );
      },
    },
  ],
});
