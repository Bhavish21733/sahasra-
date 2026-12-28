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
  Phone,
  ShieldCheck,
  Stethoscope,
  UserRoundCheck,
} from "lucide-react";
import {
  CLINIC,
  EDITORIAL_MEDIA,
  getDisplayTestimonials,
  getVerifiedDentists,
  getVerifiedFacilities,
} from "@/data/clinic";
import { getVisibleServices } from "@/data/services";
import { getLatestBlogs } from "@/data/blogs";
import { getDisplayGalleryImages } from "@/data/gallery";
import { HOME_FAQS } from "@/data/faqs";
import { SEO_MAP, buildPageMetadata } from "@/data/seo";
import { buildFaqSchema } from "@/lib/schema";
import { JsonLd } from "@/components/ui/JsonLd";
import { HeroFeatureStrip } from "@/components/ui/HeroFeatureStrip";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { FaqSideCard } from "@/components/sections/FaqSideCard";
import { ServicesCarousel } from "@/components/sections/ServicesCarousel";
import { ReviewsCarousel } from "@/components/sections/ReviewsCarousel";
import { BlogCard } from "@/components/sections/BlogCard";
import { ContactCtaSection } from "@/components/sections/ContactCtaSection";
import { TrustMarquee } from "@/components/sections/TrustMarquee";

export const metadata = buildPageMetadata({
  title: SEO_MAP.home.title,
  description: SEO_MAP.home.description,
  path: SEO_MAP.home.path,
  imagePath: EDITORIAL_MEDIA.hero.src,
  imageAlt: EDITORIAL_MEDIA.hero.alt,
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

export default function HomePage() {
  const allServices = getVisibleServices();
  const latestBlogs = getLatestBlogs(3);
  const { images: galleryItems, showingSamples: galleryShowingSamples } =
    getDisplayGalleryImages();
  const galleryStrip = galleryItems.slice(0, 4);
  const { items: reviewItems, showingSamples: reviewsShowingSamples } =
    getDisplayTestimonials();
  const verifiedDentists = getVerifiedDentists();
  const verifiedFacilities = getVerifiedFacilities();

  return (
    <>
      <JsonLd data={buildFaqSchema(HOME_FAQS)} />

      {/* 1. HERO — Modeled directly on Reference 3 with user's exact background photo */}
      <section className="relative overflow-hidden bg-navy-950 text-white">
        <div className="absolute inset-0">
          <Image
            src={EDITORIAL_MEDIA.hero.src}
            alt={EDITORIAL_MEDIA.hero.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-[72%_center] sm:object-[68%_center] lg:object-right"
          />
          <div aria-hidden="true" className="hero-overlay-reference absolute inset-0" />
        </div>

        <div className="container-page relative flex min-h-[460px] items-center pb-12 pt-8 sm:min-h-[540px] sm:pb-20 sm:pt-16 lg:min-h-[600px] lg:pb-24 lg:pt-20">
          <div className="w-full max-w-xl lg:max-w-[40rem]">
            {/* Outlined clinic pill badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-navy-950/35 px-3.5 py-1.5 text-[11.5px] font-medium text-white backdrop-blur-md sm:px-4 sm:text-[13px]">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className="h-3.5 w-3.5 text-cyan-300 sm:h-4 sm:w-4"
              >
                <path
                  d="M12 3.25C8.55 3.25 6.2 5.45 6.2 8.7C6.2 10.65 6.85 12.1 7.42 13.7C8.1 15.6 8.35 19.65 9.95 20.55C10.95 21.12 11.42 17.5 12 17.5C12.58 17.5 13.05 21.12 14.05 20.55C15.65 19.65 15.9 15.6 16.58 13.7C17.15 12.1 17.8 10.65 17.8 8.7C17.8 5.45 15.45 3.25 12 3.25Z"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>{CLINIC.name}</span>
            </div>

            {/* Big bold 3-line headline on mobile; crisp 2-line headline on desktop */}
            <h1 className="font-display mt-4 text-[34px] font-extrabold leading-[1.1] tracking-[-0.03em] text-white min-[410px]:text-[37px] sm:mt-6 sm:text-[50px] sm:leading-[1.08] lg:text-[62px] lg:leading-[1.06]">
              <span className="block sm:inline">Your Smile </span>
              <span className="block sm:inline">Deserves</span>
              <br className="hidden sm:block" />
              <span className="block whitespace-nowrap sm:inline">
                Expert{" "}
                <span className="relative inline-block text-cyan-300">
                  Dental Care
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 260 18"
                    fill="none"
                    preserveAspectRatio="none"
                    className="absolute -bottom-1 left-0 h-2.5 w-full text-cyan-400 sm:-bottom-1.5 sm:h-3"
                  >
                    <path
                      d="M3 13C66 4 176 2 257 9"
                      stroke="currentColor"
                      strokeWidth="4.2"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </span>
            </h1>

            <p className="mt-4 max-w-lg text-[14.5px] leading-relaxed text-sky-50/92 sm:mt-6 sm:text-[17.5px]">
              Complete dental care for you and your family at{" "}
              {CLINIC.name} in Vizianagaram.
            </p>

            {/* 2 pill CTAs */}
            <div className="mt-6 flex flex-col gap-2.5 sm:mt-8 sm:flex-row sm:items-center sm:gap-3">
              <Link
                href="/contact#enquiry"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-white px-6 text-[13.5px] font-bold text-navy-950 shadow-[0_12px_30px_-12px_rgba(0,0,0,0.5)] transition-all hover:-translate-y-0.5 hover:bg-surface-subtle sm:h-[52px] sm:px-7 sm:text-sm"
              >
                <CalendarCheck className="h-4 w-4 text-navy-950" aria-hidden="true" />
                <span>Book an Appointment</span>
                <ArrowRight className="h-4 w-4 text-teal-700" aria-hidden="true" />
              </Link>
              <a
                href={CLINIC.contact.phoneHref}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-white/60 bg-navy-950/30 px-6 text-[13.5px] font-bold text-white backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-white hover:bg-white/15 sm:h-[52px] sm:px-7 sm:text-sm"
              >
                <Phone className="h-4 w-4 text-white" aria-hidden="true" />
                <span>Call {CLINIC.contact.phoneDisplay}</span>
              </a>
            </div>

            {/* Refined icon strip: 2 side-by-side on mobile, 3 on desktop */}
            <HeroFeatureStrip
              className="mt-5 sm:mt-8"
              items={[
                { top: "General &", bottom: "Preventive Care", icon: "tooth" },
                { top: "Multiple", bottom: "Care Topics", icon: "layers" },
                { top: "Comfortable", bottom: "Experience", icon: "shield" },
              ]}
            />
          </div>
        </div>

        {/* Flowing smooth curved bottom wave matching Reference 3 */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 72"
          fill="none"
          preserveAspectRatio="none"
          className="relative -mb-px block h-9 w-full sm:h-14"
        >
          <path
            d="M0 44C220 82 540 4 930 34C1180 53 1340 40 1440 20V72H0V44Z"
            fill="#ffffff"
          />
        </svg>
      </section>

      {/* 2. FLOATING AUTO-SCROLLING TRUST STRIP */}
      <TrustMarquee />

      {/* 3. ABOUT US — Clean Reference 1/2 split */}
      <section aria-labelledby="about-heading" className="bg-white py-12 sm:py-16 lg:py-20">
        <div className="container-page">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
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
                  Reception at {CLINIC.name}, Siriyalapeta, Vizianagaram
                </figcaption>
              </figure>
            </div>

            <div className="lg:col-span-6">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-teal-700">
                About Us
              </p>
              <h2
                id="about-heading"
                className="font-display mt-2.5 text-balance text-3xl font-extrabold tracking-[-0.025em] text-navy-950 sm:text-4xl"
              >
                Caring for Your Smile in Vizianagaram
              </h2>
              <p className="mt-4 text-[15.5px] leading-relaxed text-ink-secondary">
                {CLINIC.name} is dedicated to providing attentive, personalized dental care in a comfortable and welcoming setting in Siriyalapeta, Vizianagaram. We focus on clear explanations so you always understand your oral health options.
              </p>

              <ul className="mt-6 space-y-3 text-[15px] font-medium text-navy-950">
                <li className="flex items-center gap-3">
                  <CheckCircle2
                    className="h-5 w-5 shrink-0 text-teal-600"
                    aria-hidden="true"
                  />
                  <span>Patient-focused dental care &amp; consultations</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle2
                    className="h-5 w-5 shrink-0 text-teal-600"
                    aria-hidden="true"
                  />
                  <span>Multiple general &amp; speciality treatment topics</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle2
                    className="h-5 w-5 shrink-0 text-teal-600"
                    aria-hidden="true"
                  />
                  <span>Clean, calm, approachable consultation environment</span>
                </li>
              </ul>

              {verifiedFacilities.length > 0 && (
                <div className="mt-5 flex flex-wrap gap-2">
                  {verifiedFacilities.map((facility) => (
                    <span
                      key={facility.id}
                      className="rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-800 ring-1 ring-teal-600/20"
                    >
                      {facility.title}
                    </span>
                  ))}
                </div>
              )}

              <div className="mt-8">
                <Link
                  href="/about"
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-navy-950/20 bg-white px-6 text-sm font-bold text-navy-950 transition-colors hover:border-teal-700 hover:bg-teal-50 hover:text-teal-700"
                >
                  <span>Know More About Us</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. COMPREHENSIVE DENTAL SERVICES — Soft Ice-Blue Wash + Auto-Scroll Carousel (3 desktop / 1 mobile) */}
      <section
        aria-labelledby="services-heading"
        className="bg-ice-wash border-y border-border/70 py-14 sm:py-18 lg:py-20"
      >
        <div className="container-page">
          <div className="mb-9 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-teal-700">
                Our Services
              </p>
              <h2
                id="services-heading"
                className="font-display mt-2 text-balance text-3xl font-extrabold tracking-[-0.025em] text-navy-950 sm:text-4xl"
              >
                Comprehensive Dental Services
              </h2>
              <p className="mt-2.5 text-[15px] leading-relaxed text-ink-secondary">
                Explore common dental treatments with photos below. Availability is confirmed during consultation—call{" "}
                <a
                  href={CLINIC.contact.phoneHref}
                  className="font-semibold text-teal-700 hover:underline underline-offset-4"
                >
                  {CLINIC.contact.phoneDisplay}
                </a>
                .
              </p>
            </div>
            <Link
              href="/services"
              className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full border border-navy-950/20 bg-white px-6 text-sm font-bold text-navy-950 transition-colors hover:border-teal-700 hover:bg-teal-700 hover:text-white"
            >
              <span>View All Services</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <ServicesCarousel services={allServices} />
        </div>
      </section>

      {/* 5. WHY CHOOSE US — Reference 1/2 split (Left text + CTA, Right 2x2 white cards) */}
      <section aria-labelledby="why-choose-heading" className="bg-white py-14 sm:py-18 lg:py-20">
        <div className="container-page">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-teal-700">
                Why Choose Us
              </p>
              <h2
                id="why-choose-heading"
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
                    className="rounded-2xl border border-border bg-white p-6 shadow-[0_8px_28px_-20px_rgba(7,36,72,0.18)] transition-all hover:border-teal-600/35 hover:-translate-y-0.5"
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

      {/* 6. CREATIVE RESPONSIVE 3-STEP PROCESS */}
      <section
        aria-labelledby="process-heading"
        className="border-y border-border/70 bg-gradient-to-b from-surface-subtle to-white py-14 sm:py-18 lg:py-20"
      >
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-teal-700">
              How It Works
            </p>
            <h2
              id="process-heading"
              className="font-display mt-2 text-balance text-3xl font-extrabold tracking-[-0.025em] text-navy-950 sm:text-4xl"
            >
              Your Care in 3 Simple Steps
            </h2>
            <p className="mt-3 text-[15.5px] leading-relaxed text-ink-secondary">
              From scheduling your consultation to understanding your personalized plan—clear, calm, and effortless.
            </p>
          </div>

          <div className="relative mt-12">
            {/* Horizontal dashed connector line on desktop */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-[16%] right-[16%] top-12 hidden border-t-2 border-dashed border-teal-600/30 md:block"
            />

            <ol className="relative grid gap-6 md:grid-cols-3 lg:gap-8">
              {THREE_STEPS.map((step, idx) => {
                const Icon = step.icon;
                return (
                  <li key={step.number} className="group relative">
                    {/* Mobile vertical connector */}
                    {idx < THREE_STEPS.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="absolute -bottom-6 left-10 h-6 border-l-2 border-dashed border-teal-600/30 md:hidden"
                      />
                    )}
                    <div className="relative flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-white p-7 shadow-[0_12px_36px_-24px_rgba(7,36,72,0.18)] transition-all duration-300 hover:-translate-y-1 hover:border-teal-600/40 hover:shadow-[0_20px_44px_-22px_rgba(22,104,184,0.25)]">
                      {/* Soft decorative giant step watermark */}
                      <span
                        aria-hidden="true"
                        className="font-display pointer-events-none absolute right-5 top-3 text-6xl font-extrabold tracking-[-0.04em] text-teal-50 select-none transition-colors group-hover:text-teal-100"
                      >
                        {step.number}
                      </span>

                      {/* Icon bubble */}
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

                      {/* Bottom subtle progress bar */}
                      <div
                        aria-hidden="true"
                        className="mt-6 h-1 w-full overflow-hidden rounded-full bg-surface-tinted"
                      >
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-navy-900 to-cyan-400 transition-all duration-500"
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

      {/* 7. A LOOK INSIDE OUR CLINIC — Reference 1/2 4-image horizontal showcase */}
      {galleryStrip.length > 0 && (
        <section aria-labelledby="gallery-preview-heading" className="bg-white py-14 sm:py-18">
          <div className="container-page">
            <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-teal-700">
                  Our Clinic
                </p>
                <h2
                  id="gallery-preview-heading"
                  className="font-display mt-2 text-3xl font-extrabold tracking-[-0.025em] text-navy-950 sm:text-4xl"
                >
                  A Look Inside Our Clinic
                </h2>
                <p className="mt-1.5 text-sm text-ink-secondary">
                  {galleryShowingSamples
                    ? "Preview imagery demonstrating the gallery layout — genuine clinic photos will replace these upon owner approval."
                    : "Explore our verified reception, consultation, and treatment spaces in Vizianagaram."}
                </p>
              </div>
              <Link
                href="/gallery"
                className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full border border-navy-950/20 bg-white px-6 text-sm font-bold text-navy-950 transition-colors hover:border-teal-700 hover:bg-teal-50 hover:text-teal-700"
              >
                <span>View Full Gallery</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {galleryStrip.map((photo) => (
                <Link
                  key={photo.id}
                  href="/gallery"
                  className="group overflow-hidden rounded-2xl border border-border bg-white shadow-[0_6px_20px_-14px_rgba(7,36,72,0.16)]"
                >
                  <figure>
                    <div className="relative aspect-[4/3] overflow-hidden bg-surface-subtle">
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        fill
                        sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                    </div>
                    <figcaption className="flex items-center justify-between gap-2 px-4 py-3">
                      <span className="truncate text-sm font-bold text-navy-950 group-hover:text-teal-700">
                        {photo.title}
                      </span>
                      {photo.isSampleShowcase && (
                        <span className="shrink-0 rounded-full bg-surface-subtle px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.05em] text-ink-muted ring-1 ring-border">
                          Preview
                        </span>
                      )}
                    </figcaption>
                  </figure>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 8. GOOGLE REVIEWS AUTO-SCROLL CAROUSEL (3 desktop / 2 tablet / 1 mobile) */}
      {reviewItems.length > 0 && (
        <section
          aria-labelledby="reviews-heading"
          className="bg-ice-wash border-y border-border/70 py-14 sm:py-18 lg:py-20"
        >
          <div className="container-page">
            <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-teal-700">
                  Google Reviews
                </p>
                <h2
                  id="reviews-heading"
                  className="font-display mt-2 text-balance text-3xl font-extrabold tracking-[-0.025em] text-navy-950 sm:text-4xl"
                >
                  What Patients Say About Us
                </h2>
                <p className="mt-2 text-[15px] text-ink-secondary">
                  {reviewsShowingSamples
                    ? "Auto-scrolling review carousel preview — verified Google Business Profile reviews can be plugged in directly."
                    : "Verified patient feedback shared on Google Business Profile."}
                </p>
              </div>
              <a
                href={CLINIC.google.businessProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full border border-navy-950/20 bg-white px-6 text-sm font-bold text-navy-950 transition-colors hover:border-teal-700 hover:bg-teal-700 hover:text-white"
              >
                <span>View on Google</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <ReviewsCarousel
              reviews={reviewItems}
              showingSamples={reviewsShowingSamples}
            />
          </div>
        </section>
      )}

      {/* Conditional Verified Dentist Profiles */}
      {verifiedDentists.length > 0 && (
        <section
          aria-labelledby="team-heading"
          className="border-b border-border bg-white py-14 sm:py-18"
        >
          <div className="container-page">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-teal-700">
              Clinical Team
            </p>
            <h2
              id="team-heading"
              className="font-display mt-2 text-3xl font-extrabold tracking-[-0.025em] text-navy-950"
            >
              Meet Our Dentists
            </h2>
            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {verifiedDentists.map((dentist) => (
                <article
                  key={dentist.id}
                  className="overflow-hidden rounded-2xl border border-border bg-surface-subtle p-6"
                >
                  {dentist.photoUrl ? (
                    <div className="relative mb-5 aspect-[4/3] overflow-hidden rounded-xl bg-white">
                      <Image
                        src={dentist.photoUrl}
                        alt={dentist.photoAlt ?? dentist.name}
                        fill
                        sizes="(max-width: 767px) 100vw, 33vw"
                        className="object-cover"
                      />
                    </div>
                  ) : (
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-teal-50 text-teal-700">
                      <UserRoundCheck className="h-5 w-5" aria-hidden="true" />
                    </div>
                  )}
                  <h3 className="text-lg font-bold text-navy-950">
                    {dentist.name}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-teal-700">
                    {dentist.qualifications}
                  </p>
                  <p className="text-xs text-ink-muted">{dentist.role}</p>
                  {dentist.registrationNumber && (
                    <p className="mt-2 text-xs text-ink-muted">
                      Reg. No: {dentist.registrationNumber}
                      {dentist.registrationCouncil
                        ? ` (${dentist.registrationCouncil})`
                        : ""}
                    </p>
                  )}
                  <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                    {dentist.bio}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 9. BLOG — Dental Health Tips & Insights (Reference 1/2) */}
      <section aria-labelledby="blog-heading" className="bg-white py-14 sm:py-18">
        <div className="container-page">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-teal-700">
                Blog
              </p>
              <h2
                id="blog-heading"
                className="font-display mt-2 text-3xl font-extrabold tracking-[-0.025em] text-navy-950 sm:text-4xl"
              >
                Dental Health Tips &amp; Insights
              </h2>
              <p className="mt-1.5 text-[15px] text-ink-secondary">
                Patient-friendly oral health education for healthier everyday habits.
              </p>
            </div>
            <Link
              href="/blog"
              className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full border border-navy-950/20 bg-white px-6 text-sm font-bold text-navy-950 transition-colors hover:border-teal-700 hover:bg-teal-50 hover:text-teal-700"
            >
              <span>View All Blogs</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {latestBlogs.map((article) => (
              <BlogCard key={article.slug} article={article} />
            ))}
          </div>
        </div>
      </section>

      {/* 10. FAQ — Upgraded balanced visual card + clean accordion */}
      <section
        aria-labelledby="faq-heading"
        className="border-t border-border/70 bg-surface-subtle/60 py-14 sm:py-18"
      >
        <div className="container-page">
          <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <FaqSideCard
                eyebrow="FAQ"
                heading="Frequently Asked Questions"
                description="Quick, clear answers about visiting our clinic, booking consultations, and preparing for your appointment."
              />
            </div>
            <div className="lg:col-span-8">
              <FaqAccordion items={HOME_FAQS} />
            </div>
          </div>
        </div>
      </section>

      {/* 11. SIGNATURE ROUNDED BLUE CTA BANNER */}
      <ContactCtaSection />
    </>
  );
}
