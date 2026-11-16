
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
    base: "/EstateSpace/",

  plugins: [
    react(),
    tailwindcss(),
  ],

  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: "react-vendor",
              test: /node_modules\/(react|react-dom|scheduler)\//,
              priority: 30,
            },
            {
              name: "router-vendor",
              test: /node_modules\/(react-router|react-router-dom)\//,
              priority: 20,
            },
            {
              name: "supabase-vendor",
              test: /node_modules\/(@supabase|@supabase-js)\//,
              priority: 10,
            },
          ],
        },
      },
    },
  },
});
