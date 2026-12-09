import type { NextConfig } from "next";

/**
 * Security-conscious defaults: no telemetry headers, strict referrer policy,
 * and a CSP that only allows same-origin resources (plus an optional booking
 * iframe origin, configured in lib/config.ts → BOOKING_CONFIG).
 */
const BOOKING_FRAME_ORIGINS =
  "https://calendar.google.com https://cal.com https://app.cal.com https://calendly.com";

const securityHeaders = [
  { key: "X-Robots-Tag", value: "noindex, nofollow" },
  { key: "Referrer-Policy", value: "no-referrer" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
  {
    key: "Content-Security-Policy",
    value: [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline'" + (process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : ""),
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob:",
      "media-src 'self' blob:",
      "font-src 'self'",
      "connect-src 'self'" + (process.env.NODE_ENV === "development" ? " ws:" : ""),
      `frame-src ${BOOKING_FRAME_ORIGINS}`,
      "frame-ancestors 'none'",
      "base-uri 'self'",
      "form-action 'self'",
    ].join("; "),
  },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  outputFileTracingRoot: process.cwd(),
  turbopack: { root: process.cwd() },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
