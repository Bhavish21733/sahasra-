import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { CLINIC, EDITORIAL_MEDIA, getWhatsAppUrl } from "@/data/clinic";
import { SEO_MAP, buildPageMetadata } from "@/data/seo";
import { PageHero } from "@/components/sections/PageHero";
import { AppointmentForm } from "@/components/forms/AppointmentForm";
import { ClinicMapEmbed } from "@/components/sections/ClinicMapEmbed";

export const metadata = buildPageMetadata({
  title: SEO_MAP.contact.title,
  description: SEO_MAP.contact.description,
  path: SEO_MAP.contact.path,
});

export default function ContactPage() {
  const whatsappUrl = getWhatsAppUrl(
    `Hello ${CLINIC.name}, I would like to enquire about an appointment.`
  );

  return (
    <>
      <PageHero
        title="Contact Sahasra"
        titleHighlight="Dental Clinic"
        description="Call directly, open Google Maps directions to Siriyalapeta, Vizianagaram, or send an appointment enquiry below."
        backgroundImage={EDITORIAL_MEDIA.heroMinimal}
        primaryCta={{
          label: `Call ${CLINIC.contact.phoneDisplay}`,
          href: CLINIC.contact.phoneHref,
          icon: "phone",
        }}
        secondaryCta={{
          label: "Get Directions",
          href: CLINIC.google.directionsUrl,
          icon: "directions",
          external: true,
        }}
        features={[
          { top: "Direct Phone", bottom: "Enquiries", icon: "phone" },
          { top: "Siriyalapeta,", bottom: "PIN 535003", icon: "map" },
          { top: "Google Maps", bottom: "Directions", icon: "calendar" },
        ]}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Contact Us", path: "/contact" },
        ]}
      />

      <section className="py-14 sm:py-20">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left column: Clinic Contact Details */}
            <div className="space-y-6 lg:col-span-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-700">
                  Clinic Information
                </p>
                <h2 className="mt-2 text-2xl font-extrabold tracking-[-0.02em] text-navy-950 sm:text-3xl">
                  {CLINIC.name}
                </h2>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-secondary">
                  Serving patients in Siriyalapeta, Vizianagaram, and surrounding areas of Andhra Pradesh.
                </p>
              </div>

              <div className="space-y-4 rounded-2xl border border-border bg-surface-subtle p-6">
                <div className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-teal-700 ring-1 ring-border">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.08em] text-ink-muted">
                      Address
                    </p>
                    <p className="mt-1 text-[15px] font-medium leading-relaxed text-navy-950">
                      {CLINIC.address.full}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 border-t border-border/80 pt-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-teal-700 ring-1 ring-border">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.08em] text-ink-muted">
                      Contact Number
                    </p>
                    <a
                      href={CLINIC.contact.phoneHref}
                      className="mt-1 block text-lg font-bold text-navy-950 transition-colors hover:text-teal-700"
                    >
                      {CLINIC.contact.phoneDisplay}
                    </a>
                    <p className="text-xs text-ink-muted">
                      Tap to call on mobile devices
                    </p>
                  </div>
                </div>

                {CLINIC.contact.email && (
                  <div className="flex items-start gap-3.5 border-t border-border/80 pt-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-teal-700 ring-1 ring-border">
                      <Mail className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.08em] text-ink-muted">
                        Email
                      </p>
                      <a
                        href={`mailto:${CLINIC.contact.email}`}
                        className="mt-1 block text-[15px] font-medium text-teal-700 hover:underline underline-offset-4"
                      >
                        {CLINIC.contact.email}
                      </a>
                    </div>
                  </div>
                )}

                {CLINIC.openingHoursConfirmed && CLINIC.openingHours.length > 0 && (
                  <div className="flex items-start gap-3.5 border-t border-border/80 pt-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-teal-700 ring-1 ring-border">
                      <Clock className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.08em] text-ink-muted">
                        Opening Hours
                      </p>
                      <ul className="mt-1 space-y-1 text-sm text-navy-950">
                        {CLINIC.openingHours.map((entry) => (
                          <li key={entry.dayLabel}>
                            <span className="font-semibold">{entry.dayLabel}:</span>{" "}
                            {entry.timeLabel}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>

              {/* Action buttons */}
              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a
                  href={CLINIC.contact.phoneHref}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-navy-900 px-6 text-sm font-semibold text-white transition-colors hover:bg-navy-800"
                >
                  <Phone className="h-4 w-4 text-cyan-300" aria-hidden="true" />
                  <span>Call Now</span>
                </a>

                <a
                  href={CLINIC.google.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-border-strong bg-white px-6 text-sm font-semibold text-navy-950 transition-colors hover:bg-surface-subtle"
                >
                  <MapPin className="h-4 w-4 text-teal-700" aria-hidden="true" />
                  <span>Get Directions</span>
                </a>

                {whatsappUrl && (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-teal-700/30 bg-teal-50 px-6 text-sm font-semibold text-teal-800 transition-colors hover:bg-teal-100"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>WhatsApp Enquiry</span>
                  </a>
                )}
              </div>

              <div className="flex flex-wrap gap-x-6 gap-y-2 pt-2 text-sm">
                <a
                  href={CLINIC.google.businessProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-teal-700 hover:text-navy-900 hover:underline underline-offset-4"
                >
                  <span>Google Business Profile</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-1 font-medium text-ink-secondary hover:text-navy-950"
                >
                  <span>View Services</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-1 font-medium text-ink-secondary hover:text-navy-950"
                >
                  <span>About Us</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Right column: Appointment Enquiry Form */}
            <div id="enquiry" className="lg:col-span-7">
              <div className="rounded-3xl border border-border bg-white p-6 shadow-[0_12px_40px_-24px_rgba(8,26,48,0.16)] sm:p-8 lg:p-10">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-700">
                  Appointment Request
                </p>
                <h2 className="mt-2 text-2xl font-extrabold tracking-[-0.02em] text-navy-950 sm:text-3xl">
                  Send an Appointment Enquiry
                </h2>
                <p className="mt-2 mb-7 text-[15px] leading-relaxed text-ink-secondary">
                  Share your contact details and preferred date. Please remember that submitting this form is an enquiry only—the clinic must confirm your appointment directly.
                </p>

                <AppointmentForm />
              </div>
            </div>
          </div>

          {/* Embedded Google Map */}
          <div className="mt-14 lg:mt-20">
            <h2 className="mb-4 text-2xl font-extrabold tracking-[-0.02em] text-navy-950">
              Location Map — Siriyalapeta, Vizianagaram
            </h2>
            <ClinicMapEmbed />
          </div>
        </div>
      </section>
    </>
  );
}
