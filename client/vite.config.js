import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

// Get the ngrok URL from environment
const NGROK_HOST = process.env.VITE_BASE_URL
  ? new URL(process.env.VITE_BASE_URL).host
  : null;

export default defineConfig({
  plugins: [tailwindcss()],
  server: {
    host: true, // listen on all addresses
    port: 5173, // your dev server port
    allowedHosts: [
      "localhost",
      ".ngrok-free.dev", // Allow all ngrok free domains
      "unmilitarized-unvivaciously-kaylynn.ngrok-free.dev", // Your specific domain
    ].filter(Boolean),
  },
});
