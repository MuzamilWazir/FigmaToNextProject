import type { NextConfig } from "next";

const nextConfig: NextConfig = {


  allowedDevOrigins: [
    "http://192.168.100.15:3000", // YOUR PC's local IP
  ],
  /* config options here */
};

export default nextConfig;
