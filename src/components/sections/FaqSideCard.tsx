import React from "react";
import Link from "next/link";
import { ArrowRight, HelpCircle, MapPin, Phone } from "lucide-react";
import { CLINIC } from "@/data/clinic";

interface FaqSideCardProps {
  eyebrow?: string;
  heading: string;
  description: string;
}

export function FaqSideCard({
  eyebrow = "Common Questions",
  heading,
  description,
}: FaqSideCardProps) {
  return (
    <div className="flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-border bg-white shadow-[0_14px_38px_-24px_rgba(7,36,72,0.18)]">
      {/* Top gradient intro block */}
      <div className="relative overflow-hidden bg-gradient-to-br from-navy-950 via-navy-900 to-teal-700 p-7 text-white sm:p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-cyan-300/20 blur-2xl"
        />
        <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-cyan-300">
          <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{eyebrow}</span>
        </span>
        <h2
          id="faq-heading"
          className="font-display mt-4 text-balance text-2xl font-extrabold tracking-[-0.025em] text-white sm:text-3xl"
        >
          {heading}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-sky-100/90">
          {description}
        </p>
      </div>

      {/* Bottom quick-help action card */}
      <div className="flex flex-1 flex-col justify-between bg-surface-subtle p-7 sm:p-8">
        <div>
          <p className="text-sm font-bold text-navy-950">
            Still have a question?
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
            Speak directly with our clinic desk in Siriyalapeta for appointment timings or general enquiries.
          </p>
          <p className="mt-3 inline-flex items-start gap-2 text-xs text-ink-muted">
            <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-700" aria-hidden="true" />
            <span>{CLINIC.address.locality}, {CLINIC.address.city} — {CLINIC.address.postalCode}</span>
          </p>
        </div>

        <div className="mt-6 flex flex-col gap-2.5">
          <a
            href={CLINIC.contact.phoneHref}
            className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-navy-950 px-5 text-sm font-bold text-white transition-colors hover:bg-teal-700"
          >
            <Phone className="h-4 w-4 text-cyan-300" aria-hidden="true" />
            <span>Call {CLINIC.contact.phoneDisplay}</span>
          </a>
          <Link
            href="/contact#enquiry"
            className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full border border-border-strong bg-white px-5 text-sm font-bold text-navy-950 transition-colors hover:border-teal-700 hover:text-teal-700"
          >
            <span>Send an Enquiry</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
