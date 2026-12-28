import React from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowRight,
  CalendarClock,
  FileText,
  Globe,
  Phone,
  Scale,
  Stethoscope,
} from "lucide-react";
import { CLINIC } from "@/data/clinic";
import { buildPageMetadata } from "@/data/seo";
import { PageHero } from "@/components/sections/PageHero";

export const metadata = buildPageMetadata({
  title: "Terms & Conditions | Sahasra Multi Speciality Dental Clinic",
  description:
    "Website usage terms, educational content disclaimer, and appointment enquiry conditions for Sahasra Multi Speciality Dental Clinic, Vizianagaram.",
  path: "/terms-and-conditions",
});

const TERMS_SECTIONS = [
  {
    number: "01",
    icon: FileText,
    title: "General Website Use",
    paragraphs: [
      `This website provides general information about ${CLINIC.name} in Siriyalapeta, Vizianagaram, Andhra Pradesh, including location details, contact methods, and patient education articles.`,
      "By accessing or browsing this website, you agree to use it lawfully and for personal, non-commercial informational purposes.",
    ],
  },
  {
    number: "02",
    icon: Stethoscope,
    title: "Educational Content & Medical Disclaimer",
    paragraphs: [
      "All treatment descriptions, FAQs, and blog articles on this website are intended strictly for general oral-health education. They do not constitute medical or dental advice, diagnosis, or a guarantee of any specific clinical outcome.",
      "Every patient's dental needs are unique. Individual suitability and treatment recommendations are determined only after an in-person clinical examination by a qualified dental professional.",
    ],
  },
  {
    number: "03",
    icon: CalendarClock,
    title: "Appointment Enquiries & Confirmation",
    paragraphs: [
      "Submitting an enquiry form on this website or calling to request a visit does not automatically guarantee an appointment slot.",
      "All requested dates, timings, and specific treatment availability remain subject to direct confirmation from the clinic team.",
    ],
  },
  {
    number: "04",
    icon: AlertCircle,
    title: "Emergency Dental Care",
    paragraphs: [
      "Online enquiry forms are not monitored continuously and must not be used for medical or dental emergencies.",
      `For urgent concerns such as severe swelling, facial trauma, or difficulty swallowing, call emergency medical services or seek immediate in-person clinical care. For non-emergency queries, call ${CLINIC.contact.phoneDisplay}.`,
    ],
  },
  {
    number: "05",
    icon: Globe,
    title: "External Links & Accuracy",
    paragraphs: [
      "This website links to third-party services such as Google Maps and Google Business Profile. We are not responsible for the availability, policies, or content of external websites.",
      "We make reasonable efforts to keep clinic information accurate, but details such as service availability or operating hours may change without prior website notice.",
    ],
  },
  {
    number: "06",
    icon: Scale,
    title: "Updates to These Terms",
    paragraphs: [
      `${CLINIC.name} may update these Terms & Conditions periodically to reflect website changes or operational practices. Continued use of the website indicates acceptance of the current version.`,
    ],
  },
];

export default function TermsAndConditionsPage() {
  return (
    <>
      <PageHero
        title="Terms &"
        titleHighlight="Conditions"
        description="Straightforward terms governing website use, educational dental content, and appointment enquiries."
        features={[
          { top: "Clear Website", bottom: "Guidelines", icon: "clipboard" },
          { top: "Educational", bottom: "Information Only", icon: "book" },
          { top: "Transparent", bottom: "Enquiry Policy", icon: "shield" },
        ]}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Terms & Conditions", path: "/terms-and-conditions" },
        ]}
      />

      <section className="py-12 sm:py-16 lg:py-20">
        <div className="container-page">
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left summary card */}
            <aside className="lg:col-span-4">
              <div className="rounded-3xl border border-border bg-surface-subtle p-7 lg:sticky lg:top-28">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-teal-700">
                  Quick Overview
                </p>
                <h2 className="font-display mt-2 text-2xl font-extrabold text-navy-950">
                  Key Terms
                </h2>
                <ul className="mt-5 space-y-3 text-sm text-ink-secondary">
                  <li className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-600" />
                    <span>Website articles are educational, not a clinical diagnosis.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-600" />
                    <span>Appointment forms require direct confirmation by the clinic.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-600" />
                    <span>Do not rely on web forms for urgent medical emergencies.</span>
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
                    href="/privacy-policy"
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-border-strong bg-white px-5 text-sm font-bold text-navy-950 transition-colors hover:border-teal-700 hover:text-teal-700"
                  >
                    <span>Privacy Policy</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </aside>

            {/* Right structured cards */}
            <div className="space-y-5 lg:col-span-8">
              {TERMS_SECTIONS.map((section) => {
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
                          Clause {section.number}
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
                Note: This standard website terms notice should be reviewed by the clinic owner or legal advisor before public launch.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
