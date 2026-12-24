import type { NextConfig } from "next";

const config: NextConfig = {
  // Reads globals.css at build time on /system, so the page can never disagree with the tokens.
  outputFileTracingIncludes: { "/system": ["./app/globals.css"] },
};

export default config;
