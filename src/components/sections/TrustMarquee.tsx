import React from "react";
import {
  CalendarCheck,
  Clock,
  Compass,
  HeartHandshake,
  MapPin,
  MessageSquareText,
  Phone,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";
import { CLINIC, getVerifiedFacilities } from "@/data/clinic";

interface MarqueeItem {
  id: string;
  label: string;
  detail: string;
  href?: string;
  external?: boolean;
  icon: "care" | "shield" | "map" | "calendar" | "phone" | "compass" | "message" | "heart" | "clock";
}

function renderIcon(icon: MarqueeItem["icon"]) {
  const cls = "h-4.5 w-4.5 text-teal-700";
  switch (icon) {
    case "care":
      return <Stethoscope className={cls} aria-hidden="true" />;
    case "shield":
      return <ShieldCheck className={cls} aria-hidden="true" />;
    case "map":
      return <MapPin className={cls} aria-hidden="true" />;
    case "calendar":
      return <CalendarCheck className={cls} aria-hidden="true" />;
    case "phone":
      return <Phone className={cls} aria-hidden="true" />;
    case "compass":
      return <Compass className={cls} aria-hidden="true" />;
    case "message":
      return <MessageSquareText className={cls} aria-hidden="true" />;
    case "heart":
      return <HeartHandshake className={cls} aria-hidden="true" />;
    case "clock":
      return <Clock className={cls} aria-hidden="true" />;
  }
}

export function TrustMarquee() {
  const verifiedFacilities = getVerifiedFacilities();

  const items: MarqueeItem[] = [
    {
      id: "care",
      label: "Complete Dental Care",
      detail: "Consultation-first guidance",
      icon: "care",
    },
    {
      id: "approach",
      label: "Patient-Focused Care",
      detail: "Clear, unhurried visits",
      icon: "heart",
    },
    {
      id: "location",
      label: "Convenient Location",
      detail: "Siriyalapeta, Vizianagaram",
      href: CLINIC.google.directionsUrl,
      external: true,
      icon: "map",
    },
    {
      id: "appointments",
      label: "Easy Appointments",
      detail: `Call ${CLINIC.contact.phoneDisplay}`,
      href: CLINIC.contact.phoneHref,
      icon: "calendar",
    },
    {
      id: "explanations",
      label: "Clear Explanations",
      detail: "Plain-language treatment plans",
      icon: "message",
    },
    {
      id: "directions",
      label: `Plus Code ${CLINIC.address.plusCode}`,
      detail: `PIN ${CLINIC.address.postalCode}`,
      href: CLINIC.google.directionsUrl,
      external: true,
      icon: "compass",
    },
    ...(CLINIC.openingHoursConfirmed && CLINIC.openingHours.length > 0
      ? [
          {
            id: "hours",
            label: CLINIC.openingHours[0].dayLabel,
            detail: CLINIC.openingHours[0].timeLabel,
            icon: "clock" as const,
          },
        ]
      : []),
    ...verifiedFacilities.map((f) => ({
      id: `facility-${f.id}`,
      label: f.title,
      detail: "Verified clinic facility",
      icon: "shield" as const,
    })),
  ];

  const renderGroup = (isClone: boolean) => (
    <ul
      aria-hidden={isClone || undefined}
      className={`flex shrink-0 items-center gap-4 pr-4 ${
        isClone ? "trust-marquee-clone" : ""
      }`}
    >
      {items.map((item) => {
        const card = (
          <div className="flex items-center gap-3 rounded-xl border border-border/80 bg-white px-4 py-3 transition-colors hover:border-teal-600/35 hover:bg-teal-50/40">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 ring-1 ring-teal-600/15">
              {renderIcon(item.icon)}
            </span>
            <div className="leading-tight">
              <p className="whitespace-nowrap text-[13.5px] font-bold text-navy-950">
                {item.label}
              </p>
              <p className="mt-0.5 whitespace-nowrap text-[12px] text-ink-muted">
                {item.detail}
              </p>
            </div>
          </div>
        );

        return (
          <li key={`${isClone ? "clone" : "primary"}-${item.id}`}>
            {item.href ? (
              <a
                href={item.href}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noopener noreferrer" : undefined}
                tabIndex={isClone ? -1 : undefined}
                className="block"
              >
                {card}
              </a>
            ) : (
              card
            )}
          </li>
        );
      })}
    </ul>
  );

  return (
    <section
      aria-label="Clinic trust highlights"
      className="relative z-10 -mt-3 bg-white pb-6 sm:-mt-5 sm:pb-8"
    >
      <div className="container-page">
        <div className="overflow-hidden rounded-2xl border border-border bg-white p-2.5 shadow-[0_14px_40px_-20px_rgba(7,36,72,0.18)] sm:p-3">
          <div className="trust-marquee-viewport trust-marquee-mask overflow-hidden">
            <div className="trust-marquee-track">
              {renderGroup(false)}
              {renderGroup(true)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
