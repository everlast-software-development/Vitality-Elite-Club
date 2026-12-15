import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // Dev mode only: other addresses allowed to load the dev server's scripts and live reload —
  // this computer's address on the local network (the "Network" link, for testing on a phone;
  // the wildcard covers a new address from the router), and a free ngrok tunnel.
  allowedDevOrigins: ["192.168.50.56", "192.168.*.*", "*.ngrok-free.app"],
  // The booking page was removed: consultations are requested through the contact page. The
  // query string is passed along, so /book?treatment=… still fills in the message.
  async redirects() {
    return [{ source: "/book", destination: "/contact", permanent: true }];
  },
  images: {
    // Photos are resized per screen and kept at high quality (see Photo.tsx).
    qualities: [90],
    // The defaults plus 2560, so a full-screen photo on a phone gets a sharp copy without the 4K original.
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 2560, 3840],
    formats: ["image/webp"],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
