import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Phone } from "lucide-react";
import { CLINIC } from "@/data/clinic";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section className="py-20 sm:py-28">
      <div className="container-page">
        <div className="mx-auto max-w-xl rounded-3xl border border-border bg-surface-subtle p-8 text-center sm:p-12">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-700">
            Error 404
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-[-0.025em] text-navy-950 sm:text-4xl">
            We could not find that page
          </h1>
          <p className="mt-3 text-[15px] leading-relaxed text-ink-secondary">
            The link you followed may have moved or no longer exists. You can return to the homepage or call {CLINIC.name} directly.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-navy-900 px-5 text-sm font-semibold text-white hover:bg-navy-800"
            >
              <ArrowLeft className="h-4 w-4 text-cyan-300" aria-hidden="true" />
              <span>Back to Home</span>
            </Link>
            <a
              href={CLINIC.contact.phoneHref}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-border-strong bg-white px-5 text-sm font-semibold text-navy-950 hover:bg-teal-50"
            >
              <Phone className="h-4 w-4 text-teal-700" aria-hidden="true" />
              <span>Call {CLINIC.contact.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
