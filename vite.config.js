import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Menambahkan plugin tailwindcss ke dalam konfigurasi Vite
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
});
