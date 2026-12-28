import React from "react";
import Link from "next/link";
import { CalendarCheck, Phone } from "lucide-react";
import { CLINIC } from "@/data/clinic";

export function MobileStickyBar() {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-white/95 px-3 py-2.5 shadow-[0_-8px_24px_-12px_rgba(17,34,31,0.14)] backdrop-blur-md md:hidden"
      role="region"
      aria-label="Quick contact actions"
    >
      <div className="grid grid-cols-2 gap-2.5">
        <a
          href={CLINIC.contact.phoneHref}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-border-strong bg-surface-subtle text-sm font-medium text-navy-950 transition-colors active:bg-teal-50"
        >
          <Phone className="h-4 w-4 text-teal-700" aria-hidden="true" />
          <span>Call Now</span>
        </a>
        <Link
          href="/contact#enquiry"
          className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-navy-950 text-sm font-medium text-white transition-colors active:bg-teal-700"
        >
          <CalendarCheck className="h-4 w-4 text-cyan-300" aria-hidden="true" />
          <span>Book Visit</span>
        </Link>
      </div>
    </div>
  );
}
