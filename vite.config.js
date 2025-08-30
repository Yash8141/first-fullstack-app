import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  return {
    define: {
      __APP_ENV__: env.APP_ENV,
    },
    server: {
      proxy: {
        "/api": {
          target: env.VITE_API_KEY,
          changeOrigin: true,
        },
      },
    },
    plugins: [react(), tailwindcss()],
  };
});
