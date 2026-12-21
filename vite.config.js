import { defineConfig } from "vite";

export default defineConfig({
  base: "./",
  build: {
    rollupOptions: {
      output: {
        assetFileNames(asset) {
          if (asset.names.includes("resume.pdf")) {
            return "assets/Ali_Muhammad_Saeed_Resume.pdf";
          }
          return "assets/[name]-[hash][extname]";
        },
      },
    },
  },
  esbuild: { jsx: "automatic" },
});
