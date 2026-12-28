import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  CalendarCheck,
  ExternalLink,
  MapPin,
  Phone,
  Users,
} from "lucide-react";
import { JsonLd } from "@/components/ui/JsonLd";
import {
  HeroFeatureStrip,
  type HeroFeatureItem,
} from "@/components/ui/HeroFeatureStrip";
import { CLINIC, EDITORIAL_MEDIA, type EditorialMediaAsset } from "@/data/clinic";
import { buildBreadcrumbSchema, type BreadcrumbItem } from "@/lib/schema";

export interface HeroCta {
  label: string;
  href: string;
  icon?: "calendar" | "phone" | "directions" | "external" | "users";
  external?: boolean;
}

interface PageHeroProps {
  /** Optional small pill badge (defaults to clinic name) */
  badgeLabel?: string;
  /** Main heading text (white) */
  title: string;
  /** Optional second-line / inline sky-cyan highlighted word(s) with curved brush underline */
  titleHighlight?: string;
  description: string;
  /** Kept purely for invisible BreadcrumbList JSON-LD SEO — never shown in hero UI */
  breadcrumbs: BreadcrumbItem[];
  backgroundImage?: EditorialMediaAsset;
  primaryCta?: HeroCta;
  secondaryCta?: HeroCta;
  /** Up to 3 icon + 2-line label highlights (2 side-by-side on mobile, 3 on desktop) */
  features?: HeroFeatureItem[];
  children?: React.ReactNode;
}

function renderCtaIcon(icon: HeroCta["icon"], isPrimary: boolean) {
  const color = isPrimary ? "text-navy-950" : "text-white";
  switch (icon) {
    case "phone":
      return <Phone className={`h-4 w-4 ${color}`} aria-hidden="true" />;
    case "directions":
      return <MapPin className={`h-4 w-4 ${color}`} aria-hidden="true" />;
    case "external":
      return <ExternalLink className={`h-4 w-4 ${color}`} aria-hidden="true" />;
    case "users":
      return <Users className={`h-4 w-4 ${color}`} aria-hidden="true" />;
    case "calendar":
    default:
      return <CalendarCheck className={`h-4 w-4 ${color}`} aria-hidden="true" />;
  }
}

function HeroActionButton({
  cta,
  variant,
}: {
  cta: HeroCta;
  variant: "primary" | "secondary";
}) {
  const isPrimary = variant === "primary";
  const classes = isPrimary
    ? "inline-flex h-12 items-center justify-center gap-2 rounded-full bg-white px-7 text-sm font-bold text-navy-950 shadow-[0_12px_28px_-12px_rgba(0,0,0,0.48)] transition-all hover:-translate-y-0.5 hover:bg-surface-subtle"
    : "inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/60 bg-navy-950/30 px-7 text-sm font-bold text-white backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-white hover:bg-white/15";

  const isNativeAnchor =
    cta.external ||
    cta.href.startsWith("tel:") ||
    cta.href.startsWith("mailto:") ||
    cta.href.startsWith("http");

  const inner = (
    <>
      {renderCtaIcon(cta.icon, isPrimary)}
      <span>{cta.label}</span>
      {isPrimary && <ArrowRight className="h-4 w-4 text-teal-700" aria-hidden="true" />}
    </>
  );

  if (isNativeAnchor) {
    return (
      <a
        href={cta.href}
        target={cta.external ? "_blank" : undefined}
        rel={cta.external ? "noopener noreferrer" : undefined}
        className={classes}
      >
        {inner}
      </a>
    );
  }

  return (
    <Link href={cta.href} className={classes}>
      {inner}
    </Link>
  );
}

const DEFAULT_FEATURES: HeroFeatureItem[] = [
  { top: "Patient-Focused", bottom: "Dental Care", icon: "heart" },
  { top: "Clear", bottom: "Explanations", icon: "message" },
  { top: "Siriyalapeta,", bottom: "Vizianagaram", icon: "map" },
];

export function PageHero({
  badgeLabel = CLINIC.name,
  title,
  titleHighlight,
  description,
  breadcrumbs,
  backgroundImage = EDITORIAL_MEDIA.hero,
  primaryCta = {
    label: "Book an Appointment",
    href: "/contact#enquiry",
    icon: "calendar",
  },
  secondaryCta = {
    label: `Call ${CLINIC.contact.phoneDisplay}`,
    href: CLINIC.contact.phoneHref,
    icon: "phone",
  },
  features = DEFAULT_FEATURES,
  children,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-navy-950 text-white">
      {/* Keep BreadcrumbList structured data invisibly for SEO without cluttering hero UI */}
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />

      <div className="absolute inset-0">
        <Image
          src={backgroundImage.src}
          alt={backgroundImage.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-[70%_center] lg:object-right"
        />
        <div aria-hidden="true" className="hero-overlay-reference absolute inset-0" />
      </div>

      <div className="container-page relative flex min-h-[420px] items-center pb-14 pt-12 sm:min-h-[470px] sm:pb-16 sm:pt-14 lg:min-h-[520px] lg:pb-20 lg:pt-16">
        <div className="max-w-xl lg:max-w-[40rem]">
          {/* Capsule clinic badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-navy-950/35 px-4 py-1.5 text-xs font-medium text-white backdrop-blur-md sm:text-[13px]">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              className="h-4 w-4 text-cyan-300"
            >
              <path
                d="M12 3.25C8.55 3.25 6.2 5.45 6.2 8.7C6.2 10.65 6.85 12.1 7.42 13.7C8.1 15.6 8.35 19.65 9.95 20.55C10.95 21.12 11.42 17.5 12 17.5C12.58 17.5 13.05 21.12 14.05 20.55C15.65 19.65 15.9 15.6 16.58 13.7C17.15 12.1 17.8 10.65 17.8 8.7C17.8 5.45 15.45 3.25 12 3.25Z"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>{badgeLabel}</span>
          </div>

          <h1 className="font-display mt-5 text-balance text-[34px] font-extrabold leading-[1.09] tracking-[-0.03em] text-white sm:text-[46px] lg:text-[54px]">
            {title}
            {titleHighlight && (
              <>
                {" "}
                <span className="relative mt-1 inline-block text-cyan-300">
                  {titleHighlight}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 260 18"
                    fill="none"
                    preserveAspectRatio="none"
                    className="absolute -bottom-1.5 left-0 h-2.5 w-full text-cyan-400"
                  >
                    <path
                      d="M3 13C66 4 176 2 257 9"
                      stroke="currentColor"
                      strokeWidth="4.2"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </>
            )}
          </h1>

          <p className="mt-5 max-w-lg text-[15.5px] leading-relaxed text-sky-50/92 sm:text-[17px]">
            {description}
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <HeroActionButton cta={primaryCta} variant="primary" />
            <HeroActionButton cta={secondaryCta} variant="secondary" />
          </div>

          {features.length > 0 && <HeroFeatureStrip items={features} />}

          {children && <div className="mt-7">{children}</div>}
        </div>
      </div>

      {/* Double-layered soft ice-blue + white curved bottom wave */}
      <div className="relative -mb-px w-full overflow-hidden leading-none" aria-hidden="true">
        <svg
          viewBox="0 0 1440 72"
          fill="none"
          preserveAspectRatio="none"
          className="block h-10 w-full sm:h-14"
        >
          <path
            d="M0 30C240 66 560 4 940 34C1180 54 1340 42 1440 22V72H0V30Z"
            fill="#c7e4fb"
            fillOpacity="0.65"
          />
          <path
            d="M0 44C260 80 610 14 990 42C1200 58 1350 48 1440 34V72H0V44Z"
            fill="#ffffff"
          />
        </svg>
      </div>
    </section>
  );
}
