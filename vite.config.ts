import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import fs from "node:fs";
import routes from "./client/src/tool-routes.json";

export default defineConfig({
  plugins: [react(), {name:"wifi-static-route-shells", apply:"build", closeBundle(){
    const out=path.resolve(import.meta.dirname,"dist/public");
    const html=fs.readFileSync(path.join(out,"index.html"),"utf8");
    const escape=(v:string)=>v.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
    for(const [slug,title,description] of routes){
      const page=html.replace(/<title>.*?<\/title>/,`<title>${escape(title)} | WiFiToQRCode</title>`).replace(/<meta name="description" content="[^"]*">/,`<meta name="description" content="${escape(description)}">`).replace(/<link rel="canonical" href="[^"]*">/,`<link rel="canonical" href="https://wifitoqrcode.com/${slug}">`).replace('<div id="root"></div>',`<div id="root"><main><h1>${escape(title)}</h1><p>${escape(description)}</p><p>Enable JavaScript to use this free browser-based tool.</p><a href="/">WiFi QR Code Generator</a></main></div>`);
      fs.writeFileSync(path.join(out,slug+".html"),page);
    }
  }}],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "client", "src"),
      "@shared": path.resolve(import.meta.dirname, "shared"),
      "@assets": path.resolve(import.meta.dirname, "attached_assets"),
    },
  },
  root: path.resolve(import.meta.dirname, "client"),
  build: {
    outDir: path.resolve(import.meta.dirname, "dist/public"),
    emptyOutDir: true,
  },
  server: {
    fs: {
      strict: true,
      deny: ["**/.*"],
    },
  },
});
