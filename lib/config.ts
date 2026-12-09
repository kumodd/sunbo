/**
 * Sunbo — single source of truth for page configuration.
 */

export type BookingConfig = {
  /**
   * Inline scheduler rendered in the demo modal's "Book a Call" tab.
   * Works with Google Calendar appointment schedules (append `?gv=true`),
   * Cal.com (`?embed=true&theme=dark`) or Calendly.
   *
   * Set to null to hide the booking tab and show only the request form.
   *
   * NOTE: the iframe only loads after the visitor opens the modal on that tab,
   * so the landing page itself makes zero third-party requests. If you use a
   * host not listed in `frame-src` in next.config.ts, add it there.
   */
  calEmbedUrl: string | null;
  /** Public booking link, offered as an "open in new tab" fallback. */
  calPublicUrl: string | null;
  /** Which tab the modal opens on when both options exist. */
  defaultMode: "book" | "request";
  /** "Request Seat Review" opens the visitor's mail app, pre-addressed to this inbox. */
  requestEmail: string;
};

export const BOOKING_CONFIG: BookingConfig = {
  calEmbedUrl:
    "https://calendar.google.com/calendar/appointments/schedules/AcZssZ2xnbvtYr7LyOP9glJI07Y6ca-acNaV2Y2RoFDwsj2Te4BDR5taLj9MKW93mF4x_hM12bZ2QAhi?gv=true",
  calPublicUrl: "https://calendar.app.google/ejSkGfA7fvYLCHz9A",
  defaultMode: "book",
  requestEmail: "kumod353@gmail.com",
};

export const VIDEO_CONFIG = {
  src: "/demo-airgap-45s.mp4",
  /** Optional still frame shown before playback (place in /public). */
  poster: undefined as string | undefined,
};

export const SITE = {
  title: "Sunbo — The Air-Gapped Chief of Staff",
  description:
    "Zero-cloud executive vault controlled silently from your iPhone. Founding Cohort: 10 seats only.",
  ogImage: "/og-sunbo.png",
  /** Used to resolve absolute OG URLs. Set NEXT_PUBLIC_SITE_URL to your invite domain. */
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),
};
