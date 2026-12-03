import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Use React's automatic JSX runtime so JSX files do not need
// `import React from "react"` in every component.
export default defineConfig({
  plugins: [react()],
  server: {
    host: "localhost",
    port: 5173,
    strictPort: true
  }
});
