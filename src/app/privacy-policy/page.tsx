import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Database,
  FileCheck2,
  Globe,
  Lock,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { CLINIC } from "@/data/clinic";
import { buildPageMetadata } from "@/data/seo";
import { PageHero } from "@/components/sections/PageHero";

export const metadata = buildPageMetadata({
  title: "Privacy Policy | Sahasra Multi Speciality Dental Clinic",
  description:
    "How Sahasra Multi Speciality Dental Clinic handles basic appointment enquiry details submitted through this website.",
  path: "/privacy-policy",
});

const POLICY_SECTIONS = [
  {
    number: "01",
    icon: Database,
    title: "Information Collected via the Enquiry Form",
    paragraphs: [
      "When you submit an appointment enquiry on our Contact Us page, we collect only basic contact details required to follow up on your request: your name, contact number, optional preferred date, general service area of interest, and any message you choose to share.",
      "Please avoid sharing detailed medical histories, diagnostic reports, or sensitive personal health records through the website form.",
    ],
  },
  {
    number: "02",
    icon: FileCheck2,
    title: "How Your Details Are Used",
    paragraphs: [
      `Information submitted through this website is used solely to respond to your enquiry, share clinic information, or coordinate a requested consultation date with ${CLINIC.name}.`,
      "Submitting an online enquiry does not automatically confirm an appointment—confirmation is provided directly by the clinic team.",
    ],
  },
  {
    number: "03",
    icon: Lock,
    title: "Hosting, Security & Data Sharing",
    paragraphs: [
      "Website form submissions are transmitted securely over HTTPS via our hosting provider so the clinic can review incoming requests.",
      "We do not sell, rent, or trade your personal contact information to third parties for marketing purposes.",
    ],
  },
  {
    number: "04",
    icon: Globe,
    title: "Embedded Maps & External Links",
    paragraphs: [
      "Our Contact page includes an embedded Google Map, and the site links externally to Google Maps directions and the clinic's Google Business Profile.",
      "Third-party platforms operate independently under their own privacy policies and terms.",
    ],
  },
  {
    number: "05",
    icon: ShieldCheck,
    title: "Updates & Contact for Privacy Requests",
    paragraphs: [
      `If you would like to update or ask about contact details you submitted through this website, please call ${CLINIC.name} directly at ${CLINIC.contact.phoneDisplay} or visit ${CLINIC.address.full}.`,
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        title="Privacy"
        titleHighlight="Policy"
        description="Plain-language information about the minimal contact details collected through our website enquiry form."
        features={[
          { top: "Minimal Data", bottom: "Collection", icon: "lock" },
          { top: "HTTPS Form", bottom: "Handling", icon: "shield" },
          { top: "Patient", bottom: "Privacy First", icon: "heart" },
        ]}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Privacy Policy", path: "/privacy-policy" },
        ]}
      />

      <section className="py-12 sm:py-16 lg:py-20">
        <div className="container-page">
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left summary card */}
            <aside className="lg:col-span-4">
              <div className="rounded-3xl border border-border bg-surface-subtle p-7 lg:sticky lg:top-28">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-teal-700">
                  At a Glance
                </p>
                <h2 className="font-display mt-2 text-2xl font-extrabold text-navy-950">
                  Privacy Summary
                </h2>
                <ul className="mt-5 space-y-3 text-sm text-ink-secondary">
                  <li className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-600" />
                    <span>Only basic contact details requested for enquiries.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-600" />
                    <span>No selling or sharing of contact numbers with third parties.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-600" />
                    <span>No sensitive medical records collected online.</span>
                  </li>
                </ul>

                <div className="mt-7 flex flex-col gap-2.5 border-t border-border pt-6">
                  <a
                    href={CLINIC.contact.phoneHref}
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-navy-950 px-5 text-sm font-bold text-white transition-colors hover:bg-teal-700"
                  >
                    <Phone className="h-4 w-4 text-cyan-300" aria-hidden="true" />
                    <span>Call {CLINIC.contact.phoneDisplay}</span>
                  </a>
                  <Link
                    href="/terms-and-conditions"
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-border-strong bg-white px-5 text-sm font-bold text-navy-950 transition-colors hover:border-teal-700 hover:text-teal-700"
                  >
                    <span>Terms &amp; Conditions</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </aside>

            {/* Right structured policy cards */}
            <div className="space-y-5 lg:col-span-8">
              {POLICY_SECTIONS.map((section) => {
                const Icon = section.icon;
                return (
                  <article
                    key={section.number}
                    className="rounded-3xl border border-border bg-white p-6 shadow-[0_8px_24px_-20px_rgba(7,36,72,0.16)] sm:p-8"
                  >
                    <div className="flex items-start gap-4">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-teal-50 text-teal-700 ring-1 ring-teal-600/15">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-teal-700">
                          Section {section.number}
                        </p>
                        <h3 className="font-display mt-1 text-xl font-bold text-navy-950">
                          {section.title}
                        </h3>
                        <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-ink-secondary">
                          {section.paragraphs.map((p) => (
                            <p key={p}>{p}</p>
                          ))}
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}

              <p className="px-2 pt-2 text-xs text-ink-muted">
                Note: This general privacy notice should be reviewed by the clinic owner to reflect internal record-retention and notification workflows prior to public launch.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
