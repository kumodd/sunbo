"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowRight, ArrowUpRight, CalendarDays, Check, Loader2, Mail, Send, X } from "lucide-react";
import { BOOKING_CONFIG } from "@/lib/config";

export function DemoRequest() {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    requestAnimationFrame(() => triggerRef.current?.focus());
  }, []);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        className="group inline-flex w-full cursor-pointer items-center justify-between gap-4 rounded-lg bg-cta px-5 py-3.5 text-left text-[14.5px] font-medium leading-snug text-cta-ink short:py-3 shadow-[0_1px_0_rgba(255,255,255,0.4)_inset] transition-all duration-150 ease-out hover:-translate-y-px hover:bg-cta-hover hover:shadow-[0_1px_0_rgba(255,255,255,0.4)_inset,0_8px_24px_-8px_rgba(255,255,255,0.18)] active:translate-y-0"
      >
        <span>
          Request Private 10-Min Demo{" "}
          <span className="whitespace-nowrap text-cta-ink/60">(Founding Cohort: 10 Seats Only)</span>
        </span>
        <ArrowRight
          aria-hidden
          className="size-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
          strokeWidth={1.75}
        />
      </button>

      {open && <DemoModal onClose={close} />}
    </>
  );
}

/* ──────────────────────────────────────────────────────────────── */

function DemoModal({ onClose }: { onClose: () => void }) {
  const titleId = useId();
  const descId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const [mode, setMode] = useState<Mode>(BOOKING_CONFIG.calEmbedUrl ? BOOKING_CONFIG.defaultMode : "request");

  useEffect(() => setMounted(true), []);

  // Escape to close, focus trap, scroll lock
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key === "Tab" && panelRef.current) {
        const focusables = panelRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], input:not([disabled]), iframe, [tabindex]:not([tabindex="-1"])',
        );
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  if (!mounted) return null;

  const hasCalendar = Boolean(BOOKING_CONFIG.calEmbedUrl);
  const isBook = hasCalendar && mode === "book";

  return createPortal(
    <div
      className="modal-fade fixed inset-0 z-50 flex items-end justify-center overflow-y-auto bg-black/75 p-4 backdrop-blur-md sm:items-center sm:p-6"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descId}
        className={`modal-rise relative w-full rounded-xl border border-hairline bg-surface shadow-2xl shadow-black/80 transition-[max-width] duration-200 ease-out ${
          isBook ? "max-w-[820px]" : "max-w-[480px]"
        }`}
      >
        <div className="border-b border-hairline px-6 pb-5 pt-6 sm:px-7">
          <div className="flex items-start justify-between gap-6">
            <div>
              <p className="micro-label flex items-center gap-2 text-ink-muted">Cohort 01 · Seat Review</p>
              <h2 id={titleId} className="mt-2.5 text-xl font-medium tracking-[-0.02em] text-ink">
                Request Private 10-Min Demo
              </h2>
              <p id={descId} className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                Founding Cohort is capped at 10 seats. Live Airplane Mode proof + private Q&amp;A.
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="-mr-2 -mt-1 grid size-8 shrink-0 cursor-pointer place-items-center rounded-md text-ink-tertiary transition-colors duration-150 hover:bg-white/[0.06] hover:text-ink"
            >
              <X className="size-4" strokeWidth={1.5} />
            </button>
          </div>

          {hasCalendar && <ModeSwitch mode={mode} onChange={setMode} />}
        </div>

        {isBook ? (
          <BookingEmbed url={BOOKING_CONFIG.calEmbedUrl!} publicUrl={BOOKING_CONFIG.calPublicUrl} />
        ) : (
          <RequestForm onClose={onClose} />
        )}
      </div>
    </div>,
    document.body,
  );
}

/* ──────────────────────────────────────────────────────────────── */

type Mode = "book" | "request";

const MODES: { id: Mode; label: string }[] = [
  { id: "book", label: "Book a Call" },
  { id: "request", label: "Send Request" },
];

function ModeSwitch({ mode, onChange }: { mode: Mode; onChange: (m: Mode) => void }) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const onKeyDown = (e: React.KeyboardEvent, i: number) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next = (i + (e.key === "ArrowRight" ? 1 : MODES.length - 1)) % MODES.length;
    onChange(MODES[next].id);
    refs.current[next]?.focus();
  };

  return (
    <div
      role="tablist"
      aria-label="How would you like to book?"
      className="mt-5 grid grid-cols-2 gap-1 rounded-lg border border-hairline bg-canvas/60 p-1"
    >
      {MODES.map((m, i) => {
        const active = m.id === mode;
        const Icon = m.id === "book" ? CalendarDays : Send;
        return (
          <button
            key={m.id}
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="button"
            role="tab"
            aria-selected={active}
            tabIndex={active ? 0 : -1}
            onClick={() => onChange(m.id)}
            onKeyDown={(e) => onKeyDown(e, i)}
            className={`flex cursor-pointer items-center justify-center gap-2 rounded-md px-3 py-2 text-[13px] font-medium transition-colors duration-150 ${
              active
                ? "bg-white/[0.07] text-ink shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)]"
                : "text-ink-tertiary hover:text-ink-secondary"
            }`}
          >
            <Icon aria-hidden className="size-3.5" strokeWidth={1.5} />
            {m.label}
          </button>
        );
      })}
    </div>
  );
}

/* ──────────────────────────────────────────────────────────────── */

function BookingEmbed({ url, publicUrl }: { url: string; publicUrl: string | null }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <div className="px-3 pb-3 pt-3 sm:px-4 sm:pb-4" role="tabpanel">
      {/* Google's scheduler is light-only; framed as a quiet inset card. */}
      <div
        className={`relative h-[min(600px,60dvh)] overflow-hidden rounded-lg border border-hairline transition-colors duration-300 ${
          loaded ? "bg-[#fafafa]" : "bg-surface"
        }`}
      >
        {!loaded && (
          <div className="micro-label absolute inset-0 grid place-items-center bg-surface text-ink-muted">
            <span className="inline-flex items-center gap-2">
              <Loader2 aria-hidden className="size-3.5 animate-spin" strokeWidth={1.75} />
              Loading private calendar…
            </span>
          </div>
        )}
        <iframe
          src={url}
          title="Book a private 10-minute demo"
          className={`size-full border-0 transition-opacity duration-300 ${loaded ? "opacity-100" : "opacity-0"}`}
          referrerPolicy="no-referrer"
          onLoad={() => setLoaded(true)}
        />
      </div>
      <div className="micro-label mt-3 flex flex-col gap-1.5 px-1 text-[10px] tracking-[0.1em] text-ink-muted sm:flex-row sm:items-center sm:justify-between">
        <span>Scheduling handled by Google Calendar</span>
        {publicUrl && (
          <a
            href={publicUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-ink-tertiary transition-colors duration-150 hover:text-ink"
          >
            Open in new tab
            <ArrowUpRight aria-hidden className="size-3" strokeWidth={1.75} />
          </a>
        )}
      </div>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────────── */

type FormStatus = "idle" | "drafted";

function buildMailto(data: { name: string; roleFirm: string; contact: string }) {
  const subject = `Sunbo Demo Request — ${data.name}, ${data.roleFirm}`;
  const body = [
    "Hello Sunbo team,",
    "",
    "I'd like to request a seat review for the Founding Cohort private 10-min demo.",
    "",
    `Name: ${data.name}`,
    `Role & Firm: ${data.roleFirm}`,
    `Direct Contact: ${data.contact}`,
    "",
    "— Sent from the Sunbo private invite page",
  ].join("\r\n");
  return `mailto:${BOOKING_CONFIG.requestEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function RequestForm({ onClose }: { onClose: () => void }) {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [mailto, setMailto] = useState("");
  const [values, setValues] = useState({ name: "", roleFirm: "", contact: "" });
  const firstFieldRef = useRef<HTMLInputElement>(null);
  const doneRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    firstFieldRef.current?.focus();
  }, []);

  useEffect(() => {
    if (status === "drafted") doneRef.current?.focus();
  }, [status]);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const get = (k: string) => String(fd.get(k) ?? "").trim();
    const next = { name: get("name"), roleFirm: get("roleFirm"), contact: get("contact") };
    const href = buildMailto(next);
    setValues(next);
    setMailto(href);
    // Hand off to the visitor's own mail client — nothing is sent from this page.
    window.location.href = href;
    setStatus("drafted");
  };

  if (status === "drafted") {
    return (
      <div className="px-6 pb-7 pt-8 text-center sm:px-7" role="status" aria-live="polite">
        <div className="mx-auto grid size-11 place-items-center rounded-full border border-hairline-strong">
          <Check className="size-5 text-ink" strokeWidth={1.5} />
        </div>
        <p className="mx-auto mt-5 max-w-[360px] text-[15px] leading-relaxed text-ink">
          Your request is drafted in your mail app. Press <span className="font-medium">Send</span> to
          submit it.
        </p>
        <p className="mx-auto mt-2 max-w-[360px] text-sm leading-relaxed text-ink-secondary">
          You will receive a private calendar link and 1-page security brief within 4&nbsp;hours.
        </p>
        <p className="mt-5 text-xs text-ink-tertiary">
          Mail app didn&rsquo;t open?{" "}
          <a
            href={mailto}
            className="text-ink-secondary underline decoration-white/20 underline-offset-4 transition-colors duration-150 hover:text-ink hover:decoration-white/50"
          >
            Try again
          </a>{" "}
          or write to{" "}
          <span className="select-all font-mono text-ink-secondary">{BOOKING_CONFIG.requestEmail}</span>
        </p>
        <div className="mt-7 flex items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="micro-label cursor-pointer rounded-md px-4 py-2 text-ink-tertiary transition-colors duration-150 hover:text-ink"
          >
            Edit details
          </button>
          <button
            ref={doneRef}
            type="button"
            onClick={onClose}
            className="micro-label cursor-pointer rounded-md border border-hairline px-4 py-2 text-ink-secondary transition-colors duration-150 hover:border-hairline-strong hover:text-ink"
          >
            Close
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4 px-6 pb-6 pt-5 sm:px-7">
      <Field ref={firstFieldRef} label="Name" name="name" autoComplete="name" defaultValue={values.name} required />
      <Field
        label="Role & Firm"
        name="roleFirm"
        defaultValue={values.roleFirm}
        placeholder="e.g. General Partner, Apex Ventures"
        autoComplete="organization-title"
        required
      />
      <Field
        label="Direct Contact (Email, WhatsApp, or Signal)"
        name="contact"
        defaultValue={values.contact}
        placeholder="name@firm.com · +1 555 000 0000"
        autoComplete="email"
        required
      />

      <button
        type="submit"
        className="mt-2 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-cta px-5 py-3 text-[14.5px] font-medium text-cta-ink transition-all duration-150 ease-out hover:-translate-y-px hover:bg-cta-hover hover:shadow-[0_8px_24px_-8px_rgba(255,255,255,0.18)]"
      >
        <Mail aria-hidden className="size-4" strokeWidth={1.75} />
        Request Seat Review
      </button>

      <p className="micro-label pt-1 text-center text-[10px] tracking-[0.1em] text-ink-muted">
        Opens your mail app · Nothing stored on this page
      </p>
    </form>
  );
}

type FieldProps = React.InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  name: string;
  ref?: React.Ref<HTMLInputElement>;
};

function Field({ label, name, ref, ...rest }: FieldProps) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="block text-[13px] font-medium text-ink-secondary">
        {label}
      </label>
      <input
        ref={ref}
        id={id}
        name={name}
        type="text"
        spellCheck={false}
        maxLength={160}
        className="mt-1.5 block w-full rounded-md border border-hairline bg-canvas/70 px-3.5 py-2.5 text-[15px] text-ink placeholder:text-ink-muted transition-colors duration-150 outline-none hover:border-hairline-strong focus:border-white/30 focus:ring-0"
        {...rest}
      />
    </div>
  );
}
