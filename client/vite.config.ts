import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: "/",
  plugins: [react()],
  server: {host: true},
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          react: ["react", "react-dom", "react-router-dom", "react-redux"],
          redux: ["@reduxjs/toolkit"],
          ui: ["styled-components"],
          swiper: ["swiper"],
          lottie: ['lottie-web'],
        },
      },
    },
  },
});
