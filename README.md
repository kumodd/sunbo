# Sunbo — Private Invite Page

Single-screen, invite-only landing page. Next.js (App Router) · React · TypeScript · Tailwind CSS v4 · lucide-react.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Configure

| What | Where |
| --- | --- |
| Booking modal: Google Calendar scheduler + request form tabs | `BOOKING_CONFIG` in `lib/config.ts` (`calEmbedUrl`, `calPublicUrl`, `defaultMode`; set `calEmbedUrl: null` for form-only) |
| Proof video / poster | `public/demo-airgap-45s.mp4` (placeholder included), `VIDEO_CONFIG.poster` |
| OG / Twitter image | `public/og-sunbo.png` (1200×630 placeholder included) |
| Absolute URL for link previews | `NEXT_PUBLIC_SITE_URL` env var (falls back to Vercel production URL) |
| Where seat-review requests go | `BOOKING_CONFIG.requestEmail` — "Request Seat Review" opens the visitor's mail app with a prefilled email to this address. |
| Design tokens | `@theme` block in `app/globals.css` |

## Privacy posture

- No analytics, pixels, cookies, or third-party SDKs. Fonts are self-hosted by `next/font` at build time.
- The page itself only talks to its own origin. The request form hands off to the visitor's own mail client (`mailto:`), so nothing is stored or sent by the site. The Google Calendar scheduler loads only when the visitor opens the booking tab.
- `noindex, nofollow` via both `<meta name="robots">` and an `X-Robots-Tag` header.
- Strict CSP, `Referrer-Policy: no-referrer`, `X-Frame-Options: DENY` (see `next.config.ts`). If you embed a scheduler on a host other than cal.com / calendly.com, add it to `frame-src`.
