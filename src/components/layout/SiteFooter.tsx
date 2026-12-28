"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Clock, MapPin, Phone } from "lucide-react";
import { ClinicLogo } from "@/components/ui/ClinicLogo";
import { CLINIC } from "@/data/clinic";
import { getFeaturedServices } from "@/data/services";
import { cn } from "@/lib/utils";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function YoutubeIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
      <path d="m10 15 5-3-5-3z" />
    </svg>
  );
}

const QUICK_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/blog", label: "Blog" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact Us" },
] as const;

const DUMMY_SOCIAL_PROFILES = [
  {
    id: "instagram",
    label: "Instagram",
    href: "https://www.instagram.com/",
    icon: InstagramIcon,
  },
  {
    id: "facebook",
    label: "Facebook",
    href: "https://www.facebook.com/",
    icon: FacebookIcon,
  },
  {
    id: "youtube",
    label: "YouTube",
    href: "https://www.youtube.com/",
    icon: YoutubeIcon,
  },
] as const;

export function SiteFooter() {
  const pathname = usePathname();
  const featuredServices = getFeaturedServices().slice(0, 6);
  const currentYear = new Date().getFullYear();

  const isActive = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <footer className="relative bg-navy-950 text-slate-300 pb-20 md:pb-0">
      <div className="container-page py-14 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand column — white transparent logo + description + social icons (GBP button removed) */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex">
              <ClinicLogo variant="light" />
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300/90">
              {CLINIC.name} provides attentive, patient-focused dental care and consultations for families in Siriyalapeta, Vizianagaram, Andhra Pradesh.
            </p>

            {/* Social media profiles (replace placeholder URLs once official handles are supplied) */}
            <div className="mt-5 flex items-center gap-2.5" aria-label="Social media profiles">
              {DUMMY_SOCIAL_PROFILES.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.id}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/8 text-slate-100 transition-colors hover:border-cyan-300 hover:bg-cyan-400/15 hover:text-cyan-300"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Mobile 2-column group: Quick Links beside Our Services */}
          <div className="grid grid-cols-2 gap-8 md:contents">
            {/* Quick links */}
            <div className="lg:col-span-2">
              <h2 className="font-sans text-xs font-bold uppercase tracking-[0.14em] text-cyan-300">
                Quick Links
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {QUICK_LINKS.map((item) => {
                  const active = isActive(item.href);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "transition-colors",
                          active
                            ? "font-semibold text-cyan-300"
                            : "text-slate-300 hover:text-cyan-300"
                        )}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Services */}
            <div className="lg:col-span-3">
              <h2 className="font-sans text-xs font-bold uppercase tracking-[0.14em] text-cyan-300">
                Our Services
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {featuredServices.map((service) => (
                  <li key={service.id}>
                    <Link
                      href={`/services#${service.slug}`}
                      className="text-slate-300 transition-colors hover:text-cyan-300"
                    >
                      {service.shortName}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Contact Us */}
          <div className="lg:col-span-3">
            <h2 className="font-sans text-xs font-bold uppercase tracking-[0.14em] text-cyan-300">
              Contact Us
            </h2>
            <ul className="mt-4 space-y-3.5 text-sm text-slate-300">
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-cyan-300" aria-hidden="true" />
                <a
                  href={CLINIC.contact.phoneHref}
                  className="font-semibold text-white transition-colors hover:text-cyan-300"
                >
                  {CLINIC.contact.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" aria-hidden="true" />
                <span>{CLINIC.address.full}</span>
              </li>
              {CLINIC.openingHoursConfirmed && CLINIC.openingHours.length > 0 && (
                <li className="flex items-start gap-2.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" aria-hidden="true" />
                  <div className="space-y-1">
                    {CLINIC.openingHours.map((entry) => (
                      <p key={entry.dayLabel}>
                        <span className="text-white">{entry.dayLabel}:</span>{" "}
                        {entry.timeLabel}
                      </p>
                    ))}
                  </div>
                </li>
              )}
            </ul>
            <div className="mt-4">
              <a
                href={CLINIC.google.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-300 transition-colors hover:text-white"
              >
                <span>Get Directions</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom legal bar */}
        <div className="mt-12 flex flex-col gap-3 border-t border-white/12 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-3">
            <p>
              &copy; {currentYear} {CLINIC.name}. All rights reserved.
            </p>
            <span aria-hidden="true" className="hidden text-white/25 sm:inline">
              |
            </span>
            <p>
              Designed by{" "}
              <a
                href="https://techarchs.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-cyan-300 transition-colors hover:text-white"
              >
                techarchs.com
              </a>
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <Link
              href="/privacy-policy"
              className={cn(
                "transition-colors",
                isActive("/privacy-policy")
                  ? "font-semibold text-cyan-300"
                  : "hover:text-cyan-300"
              )}
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-and-conditions"
              className={cn(
                "transition-colors",
                isActive("/terms-and-conditions")
                  ? "font-semibold text-cyan-300"
                  : "hover:text-cyan-300"
              )}
            >
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
