import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  ClipboardList,
  HeartHandshake,
  MapPin,
  MessageSquareText,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";
import { CLINIC, EDITORIAL_MEDIA } from "@/data/clinic";
import { SEO_MAP, buildPageMetadata } from "@/data/seo";
import { PageHero } from "@/components/sections/PageHero";

export const metadata = buildPageMetadata({
  title: SEO_MAP.about.title,
  description: SEO_MAP.about.description,
  path: SEO_MAP.about.path,
  imagePath: EDITORIAL_MEDIA.realReception.src,
  imageAlt: EDITORIAL_MEDIA.realReception.alt,
});

const TRUST_CARDS = [
  {
    icon: HeartHandshake,
    title: "Patient-First Approach",
    description:
      "Friendly consultations with unhurried listening and clear, plain-language explanations.",
  },
  {
    icon: MessageSquareText,
    title: "Transparent Guidance",
    description:
      "Understand recommended options, expected visits, and home care before deciding.",
  },
  {
    icon: MapPin,
    title: "Convenient Location",
    description:
      "Easily accessible in Siriyalapeta, Vizianagaram (535003) with Google Maps directions.",
  },
  {
    icon: ShieldCheck,
    title: "Personalized Care",
    description:
      "Treatment planning shaped around your individual dental examination and comfort.",
  },
];

const THREE_STEPS = [
  {
    number: "01",
    icon: CalendarCheck,
    tag: "Step One",
    title: "Book an Appointment",
    description:
      "Call 073966 67914 or submit an online enquiry so our team can confirm a date and time that suits you.",
  },
  {
    number: "02",
    icon: Stethoscope,
    tag: "Step Two",
    title: "Visit & Consultation",
    description:
      "Arrive at Siriyalapeta, Vizianagaram to discuss your concerns openly and receive a thorough dental check.",
  },
  {
    number: "03",
    icon: ClipboardList,
    tag: "Step Three",
    title: "Personalized Care Plan",
    description:
      "Review clear recommendations, ask questions freely, and move forward with a care plan tailored to your smile.",
  },
];

/**
 * Streamlined About Us page containing strictly:
 * Hero + About Us + Why Choose Us + Our Process (3-Step Process).
 */
export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About Sahasra"
        titleHighlight="Dental Clinic"
        description="A trusted dental care destination in Vizianagaram, focused on patient comfort, clear treatment explanations, and long-term oral health for every smile."
        backgroundImage={EDITORIAL_MEDIA.aboutHeroOperatory}
        primaryCta={{
          label: "Our Story",
          href: "#about-us",
          icon: "users",
        }}
        secondaryCta={{
          label: "Book an Appointment",
          href: "/contact#enquiry",
          icon: "calendar",
        }}
        features={[
          { top: "Patient-Focused", bottom: "Dental Care", icon: "heart" },
          { top: "Clear", bottom: "Explanations", icon: "message" },
          { top: "Siriyalapeta,", bottom: "Vizianagaram", icon: "map" },
        ]}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "About Us", path: "/about" },
        ]}
      />

      {/* 1. ABOUT US */}
      <section id="about-us" className="bg-white py-14 sm:py-18 lg:py-22">
        <div className="container-page">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-teal-700">
                About Us
              </p>
              <h2 className="font-display mt-2 text-balance text-3xl font-extrabold tracking-[-0.025em] text-navy-950 sm:text-4xl">
                Oral Healthcare Grounded in Clarity and Respect
              </h2>
              <p className="mt-5 text-[15.5px] leading-relaxed text-ink-secondary">
                Located in Siriyalapeta, Vizianagaram (PIN 535003),{" "}
                {CLINIC.name} is focused on making dental visits calm and approachable for individuals and families across Vizianagaram and nearby areas.
              </p>
              <p className="mt-4 text-[15.5px] leading-relaxed text-ink-secondary">
                Whether you are visiting for a routine check-up or exploring specific restorative or preventive care topics, we prioritize unhurried listening, straightforward explanations, and practical guidance you can use every day.
              </p>

              <ul className="mt-6 space-y-3 text-[15px] font-medium text-navy-950">
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-teal-600" aria-hidden="true" />
                  <span>Individualized discussions rather than rushed visits</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-teal-600" aria-hidden="true" />
                  <span>Honest guidance on options and aftercare</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-teal-600" aria-hidden="true" />
                  <span>Accessible location in Siriyalapeta, Vizianagaram</span>
                </li>
              </ul>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/services"
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-navy-950 px-6 text-sm font-bold text-white transition-colors hover:bg-teal-700"
                >
                  <span>Explore Dental Services</span>
                  <ArrowRight className="h-4 w-4 text-cyan-300" aria-hidden="true" />
                </Link>
                <Link
                  href="/contact#enquiry"
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-navy-950/20 bg-white px-6 text-sm font-bold text-navy-950 transition-colors hover:border-teal-700 hover:text-teal-700"
                >
                  <span>Contact the Clinic</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <figure className="overflow-hidden rounded-3xl border border-border bg-surface-subtle shadow-[0_20px_50px_-28px_rgba(7,36,72,0.22)]">
                <div className="relative aspect-[4/3]">
                  <Image
                    src={EDITORIAL_MEDIA.realReception.src}
                    alt={EDITORIAL_MEDIA.realReception.alt}
                    fill
                    sizes="(max-width: 1023px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="border-t border-border/70 bg-white px-4 py-2.5 text-xs font-medium text-ink-muted">
                  Reception — {CLINIC.name}, Vizianagaram
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* 2. WHY CHOOSE US */}
      <section
        aria-labelledby="about-why-choose-heading"
        className="bg-ice-wash border-y border-border/70 py-14 sm:py-18 lg:py-20"
      >
        <div className="container-page">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-teal-700">
                Why Choose Us
              </p>
              <h2
                id="about-why-choose-heading"
                className="font-display mt-2.5 text-balance text-3xl font-extrabold tracking-[-0.025em] text-navy-950 sm:text-4xl"
              >
                Why Patients Trust {CLINIC.shortName}
              </h2>
              <p className="mt-4 text-[15.5px] leading-relaxed text-ink-secondary">
                We focus on attentive, honest, and patient-centered dental consultations with clear communication, comfortable visits, and practical guidance for long-term oral health.
              </p>
              <div className="mt-7">
                <Link
                  href="/contact#enquiry"
                  className="inline-flex h-12 items-center gap-2 rounded-full bg-navy-950 px-7 text-sm font-bold text-white shadow-sm transition-colors hover:bg-teal-700"
                >
                  <span>Book an Appointment</span>
                  <ArrowRight className="h-4 w-4 text-cyan-300" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {TRUST_CARDS.map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.title}
                    className="rounded-2xl border border-border bg-white p-6 shadow-[0_8px_28px_-20px_rgba(7,36,72,0.18)]"
                  >
                    <div className="flex items-start gap-4">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-teal-50 text-teal-700 ring-1 ring-teal-600/15">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="text-[16px] font-bold text-navy-950">
                          {card.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                          {card.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 3. OUR PROCESS */}
      <section aria-labelledby="about-process-heading" className="bg-white py-14 sm:py-18 lg:py-20">
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-teal-700">
              Our Process
            </p>
            <h2
              id="about-process-heading"
              className="font-display mt-2 text-balance text-3xl font-extrabold tracking-[-0.025em] text-navy-950 sm:text-4xl"
            >
              Your Care in 3 Simple Steps
            </h2>
            <p className="mt-3 text-[15.5px] leading-relaxed text-ink-secondary">
              From scheduling your consultation to understanding your personalized plan—clear, calm, and effortless.
            </p>
          </div>

          <div className="relative mt-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-[16%] right-[16%] top-12 hidden border-t-2 border-dashed border-teal-600/30 md:block"
            />
            <ol className="relative grid gap-6 md:grid-cols-3 lg:gap-8">
              {THREE_STEPS.map((step, idx) => {
                const Icon = step.icon;
                return (
                  <li key={step.number} className="group relative">
                    {idx < THREE_STEPS.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="absolute -bottom-6 left-10 h-6 border-l-2 border-dashed border-teal-600/30 md:hidden"
                      />
                    )}
                    <div className="relative flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-white p-7 shadow-[0_12px_36px_-24px_rgba(7,36,72,0.18)] transition-all duration-300 hover:-translate-y-1 hover:border-teal-600/40">
                      <span
                        aria-hidden="true"
                        className="font-display pointer-events-none absolute right-5 top-3 text-6xl font-extrabold tracking-[-0.04em] text-teal-50 select-none"
                      >
                        {step.number}
                      </span>
                      <div className="relative flex items-center gap-3">
                        <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-navy-950 to-teal-700 text-white shadow-[0_10px_22px_-10px_rgba(7,36,72,0.45)]">
                          <Icon className="h-6 w-6" aria-hidden="true" />
                        </span>
                        <span className="rounded-full bg-teal-50 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.1em] text-teal-700 ring-1 ring-teal-600/15">
                          {step.tag}
                        </span>
                      </div>
                      <h3 className="font-display relative mt-6 text-xl font-bold text-navy-950">
                        {step.title}
                      </h3>
                      <p className="relative mt-2.5 flex-1 text-[15px] leading-relaxed text-ink-secondary">
                        {step.description}
                      </p>
                      <div
                        aria-hidden="true"
                        className="mt-6 h-1 w-full overflow-hidden rounded-full bg-surface-tinted"
                      >
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-navy-900 to-cyan-400"
                          style={{ width: `${(idx + 1) * 33.33}%` }}
                        />
                      </div>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </section>
    </>
  );
}
