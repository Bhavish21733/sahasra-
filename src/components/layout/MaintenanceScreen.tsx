import React from "react";
import { ArrowUpRight, Globe, Phone, Wrench } from "lucide-react";
import { ClinicLogo } from "@/components/ui/ClinicLogo";
import { CLINIC } from "@/data/clinic";
import { MAINTENANCE_CONTACT } from "@/lib/maintenance";

export function MaintenanceScreen() {
  const year = new Date().getFullYear();

  return (
    <main
      id="main-content"
      className="bg-ice-wash flex min-h-dvh w-full flex-col items-center justify-center px-4 py-10 sm:px-6 sm:py-16"
    >
      <div className="w-full max-w-xl">
        <div className="overflow-hidden rounded-3xl border border-border bg-white shadow-[0_24px_70px_-28px_rgba(7,36,72,0.22)]">
          <div className="h-1.5 w-full bg-gradient-to-r from-navy-950 via-teal-600 to-cyan-400" />

          <div className="px-6 py-9 text-center sm:px-10 sm:py-12">
            <div className="mb-7 flex justify-center">
              <ClinicLogo variant="dark" />
            </div>

            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-teal-100 bg-teal-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-teal-800">
              <Wrench className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Scheduled Maintenance</span>
            </div>

            <h1 className="font-display text-3xl font-extrabold tracking-tight text-navy-950 sm:text-4xl">
              Website Under Maintenance
            </h1>

            <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-ink-secondary sm:text-base">
              We are currently performing updates to {CLINIC.name}&rsquo;s
              website and will be back online shortly.
            </p>

            <div className="mt-8 rounded-2xl border border-border bg-surface-subtle p-5 sm:p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                Need assistance? Please contact
              </p>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <a
                  href={MAINTENANCE_CONTACT.phoneHref}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-navy-950 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-teal-700"
                >
                  <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{MAINTENANCE_CONTACT.phoneDisplay}</span>
                </a>

                <a
                  href={MAINTENANCE_CONTACT.agencyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-border-strong bg-white px-5 py-3 text-sm font-semibold text-navy-950 transition-colors hover:border-teal-600 hover:text-teal-700"
                >
                  <Globe className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{MAINTENANCE_CONTACT.agencyLabel}</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 shrink-0 opacity-70"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-ink-muted">
          &copy; {year} {CLINIC.name} &middot; Maintained by{" "}
          <a
            href={MAINTENANCE_CONTACT.agencyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-navy-900 transition-colors hover:text-teal-700"
          >
            {MAINTENANCE_CONTACT.agencyLabel}
          </a>
        </p>
      </div>
    </main>
  );
}
