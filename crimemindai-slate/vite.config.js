import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      "/analytics": {
        target: "https://crimemindai-backend-50043561931.development.catalystappsail.in",
        changeOrigin: true,
        secure: true,
      },
      "/network": {
        target: "https://crimemindai-backend-50043561931.development.catalystappsail.in",
        changeOrigin: true,
        secure: true,
      },
      "/predict": {
        target: "https://crimemindai-backend-50043561931.development.catalystappsail.in",
        changeOrigin: true,
        secure: true,
      },
      "/chatbot": {
        target: "https://crimemindai-backend-50043561931.development.catalystappsail.in",
        changeOrigin: true,
        secure: true,
      },
    },
  },
});