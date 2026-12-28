import React from "react";
import Link from "next/link";
import { ArrowRight, CalendarCheck, MapPin, MessageCircle, Phone } from "lucide-react";
import { CLINIC, getWhatsAppUrl } from "@/data/clinic";

interface ContactCtaSectionProps {
  heading?: string;
  description?: string;
}

/**
 * Clean, compact horizontal pre-footer CTA strip — balanced, uncluttered, and responsive.
 */
export function ContactCtaSection({
  heading = "Ready to Visit Sahasra Dental Clinic?",
  description = "Call our Siriyalapeta clinic desk or send a quick enquiry to request a convenient consultation time.",
}: ContactCtaSectionProps) {
  const whatsappUrl = getWhatsAppUrl(
    `Hello ${CLINIC.name}, I would like to enquire about an appointment.`
  );

  return (
    <section
      aria-labelledby="final-cta-heading"
      className="border-t border-border bg-white py-10 sm:py-12"
    >
      <div className="container-page">
        <div className="relative overflow-hidden rounded-3xl border border-teal-600/20 bg-ice-wash px-6 py-8 sm:px-10 sm:py-10 lg:px-12">
          <div className="relative flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-teal-700">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Siriyalapeta, Vizianagaram · {CLINIC.address.postalCode}</span>
              </div>
              <h2
                id="final-cta-heading"
                className="font-display mt-2 text-balance text-2xl font-extrabold tracking-[-0.025em] text-navy-950 sm:text-3xl"
              >
                {heading}
              </h2>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-secondary">
                {description}
              </p>
            </div>

            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap lg:shrink-0">
              <Link
                href="/contact#enquiry"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-navy-950 px-6 text-sm font-bold text-white shadow-sm transition-colors hover:bg-teal-700 whitespace-nowrap"
              >
                <CalendarCheck className="h-4 w-4 text-cyan-300" aria-hidden="true" />
                <span>Book an Appointment</span>
                <ArrowRight className="h-4 w-4 text-cyan-300" aria-hidden="true" />
              </Link>
              <a
                href={CLINIC.contact.phoneHref}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-navy-950/20 bg-white px-6 text-sm font-bold text-navy-950 transition-colors hover:border-teal-700 hover:text-teal-700 whitespace-nowrap"
              >
                <Phone className="h-4 w-4 text-teal-700" aria-hidden="true" />
                <span>{CLINIC.contact.phoneDisplay}</span>
              </a>
              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-teal-700/30 bg-teal-50 px-5 text-sm font-bold text-teal-800 transition-colors hover:bg-teal-100 whitespace-nowrap"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
