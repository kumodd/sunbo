import { HardDrive, Smartphone, Timer } from "lucide-react";
import { ProofVideo } from "@/components/proof-video";
import { DemoRequest } from "@/components/demo-request";

const PILLARS = [
  {
    icon: HardDrive,
    title: "Physically Air-Gapped Vault",
    body: "A dedicated SIM-less device runs all AI locally in your briefcase or desk. Zero internet access; zero cloud retention.",
  },
  {
    icon: Smartphone,
    title: "Stealth iPhone Remote",
    body: "Start, pause, and receive sanitized action items on your iPhone over an AES-256 + HMAC-SHA256 BLE tunnel. Nothing syncs to iCloud.",
  },
  {
    icon: Timer,
    title: "60-Second Audio Auto-Shred",
    body: "Raw recordings are permanently overwritten immediately after local extraction; only Principal-approved tasks leave the Vault.",
  },
] as const;

export default function Home() {
  return (
    <main className="relative z-10 min-h-dvh lg:h-dvh lg:overflow-hidden cramped:h-auto cramped:overflow-visible">
      <div className="mx-auto flex h-full min-h-dvh max-w-[1220px] flex-col justify-start gap-12 px-6 py-6 lg:min-h-0 lg:justify-between lg:gap-6 lg:px-10 lg:py-8 short:py-6 compact:gap-4 compact:py-5 cramped:min-h-dvh">
        {/* ── Top bar — metadata only, nothing clickable ───────────── */}
        <header className="flex items-center justify-between">
          <span className="select-none text-sm font-semibold tracking-[0.22em] text-ink">SUNBO</span>
          <span className="micro-label inline-flex items-center gap-2 rounded-full border border-hairline px-3 py-1.5 text-ink-secondary">
            <span aria-hidden className="size-1.5 rounded-full bg-status" />
            <span>
              Private Invite<span className="text-ink-muted"> · </span>Cohort 01
            </span>
          </span>
        </header>

        {/* ── Center grid ─────────────────────────────────────────── */}
        <section className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Narrative */}
          <div className="lg:col-span-5">
            <p className="micro-label text-ink-tertiary">Sovereign Executive Edition</p>

            <h1 className="mt-4 text-3xl font-medium leading-[1.08] tracking-[-0.03em] text-ink text-balance lg:text-[42px] short:mt-3 short:text-[38px] compact:text-[34px]">
              The Air-Gapped Chief&nbsp;of&nbsp;Staff.
            </h1>

            <p className="mt-3 text-base leading-relaxed text-ink-secondary compact:mt-2 compact:text-[15px]">
              Zero cloud. Zero network calls.{" "}
              <br className="hidden sm:block" />
              Controlled silently from your iPhone.
            </p>

            <ul className="mt-7 space-y-4 short:mt-5 short:space-y-3 compact:mt-4 compact:space-y-2.5">
              {PILLARS.map(({ icon: Icon, title, body }) => (
                <li key={title} className="flex gap-3.5">
                  <Icon
                    aria-hidden
                    className="mt-[3px] size-4 shrink-0 text-ink-tertiary"
                    strokeWidth={1.5}
                  />
                  <p className="text-[15px] leading-[1.55] text-ink-secondary short:text-[14px] short:leading-[1.5] compact:leading-[1.45]">
                    <span className="font-medium text-ink">{title}</span>
                    <span className="text-ink-muted"> — </span>
                    {body}
                  </p>
                </li>
              ))}
            </ul>

            <div className="mt-8 short:mt-6 compact:mt-5">
              <DemoRequest />
              <p className="mt-3 text-xs leading-relaxed text-ink-tertiary">
                Turnkey hardware &amp; vault setup quoted live on your demo. No public pricing tiers.
              </p>
            </div>
          </div>

          {/* Proof video */}
          <div className="lg:col-span-7">
            <ProofVideo />
            <div className="micro-label mt-3 flex flex-col gap-1 text-ink-muted sm:flex-row sm:items-center sm:justify-between">
              <span>Vault: Offline On-Device AI</span>
              <span>Link: AES-256 + HMAC-SHA256 BLE</span>
            </div>
          </div>
        </section>

        {/* ── Footer — single quiet line ──────────────────────────── */}
        <footer className="micro-label flex flex-col gap-1 border-t border-hairline pt-4 text-[10px] tracking-[0.1em] text-ink-muted sm:flex-row sm:items-center sm:justify-between sm:text-[11px] sm:tracking-[0.14em] lg:mt-0 compact:pt-3 max-lg:mt-auto">
          <span>Sunbo Sovereign Vault · Zero Telemetry Page</span>
          <span>Founding Cohort Capped at 10 Principals</span>
        </footer>
      </div>
    </main>
  );
}
