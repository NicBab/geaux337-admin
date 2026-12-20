import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  // Never ship development sample media through production output tracing.
  outputFileTracingExcludes: { "/*": ["./dev/fixtures/**/*"] },
  turbopack: {
    root: path.resolve(__dirname),
  },
};

export default nextConfig;
