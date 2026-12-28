"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarCheck, MapPin, Menu, Phone, X } from "lucide-react";
import { ClinicLogo } from "@/components/ui/ClinicLogo";
import { CLINIC } from "@/data/clinic";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/blog", label: "Blog" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  const isActive = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-200",
        scrolled
          ? "border-b border-border bg-white/98 shadow-[0_8px_28px_-18px_rgba(7,36,72,0.22)] backdrop-blur-md"
          : "border-b border-border/80 bg-white"
      )}
    >
      {/* Slim dark-navy top utility bar matching Reference 1/2 */}
      <div className="hidden bg-navy-950 text-slate-200 md:block">
        <div className="container-page flex h-9 items-center justify-between text-xs">
          <div className="flex items-center gap-2 text-slate-200/90">
            <MapPin className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
            <span>
              {CLINIC.address.full}
            </span>
          </div>
          <div className="flex items-center gap-5">
            {CLINIC.openingHoursConfirmed && CLINIC.openingHours.length > 0 && (
              <span className="text-slate-300">
                {CLINIC.openingHours[0].dayLabel}: {CLINIC.openingHours[0].timeLabel}
              </span>
            )}
            <a
              href={CLINIC.contact.phoneHref}
              className="inline-flex items-center gap-1.5 font-semibold text-white transition-colors hover:text-cyan-300"
            >
              <Phone className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
              <span>{CLINIC.contact.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main navigation bar */}
      <div className="container-page flex h-16 items-center justify-between gap-4 md:h-[74px]">
        <Link
          href="/"
          className="rounded-xl focus-visible:outline-offset-4"
          aria-label={`${CLINIC.name} — Home`}
        >
          <ClinicLogo variant="dark" />
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "rounded-lg px-3.5 py-2 text-[14px] transition-colors whitespace-nowrap",
                  active
                    ? "bg-teal-50 font-semibold text-teal-700"
                    : "font-medium text-ink-secondary hover:bg-surface-subtle hover:text-navy-950"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/contact#enquiry"
            className="inline-flex items-center gap-2 rounded-lg bg-navy-950 px-5 py-2.5 text-[13.5px] font-semibold text-white shadow-sm transition-colors hover:bg-teal-700 whitespace-nowrap"
          >
            <CalendarCheck className="h-4 w-4 text-cyan-300" aria-hidden="true" />
            <span>Book an Appointment</span>
          </Link>
        </div>

        {/* Mobile menu button */}
        <div className="flex items-center gap-2 lg:hidden">
          <a
            href={CLINIC.contact.phoneHref}
            aria-label={`Call ${CLINIC.name} on ${CLINIC.contact.phoneDisplay}`}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface-subtle text-navy-950 transition-colors hover:bg-teal-50"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-white text-navy-950 transition-colors hover:bg-surface-subtle"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation overlay drawer */}
      {mobileOpen && (
        <div className="lg:hidden">
          <div
            className="fixed inset-0 top-16 z-40 bg-navy-950/35 backdrop-blur-[2px] md:top-[110px]"
            aria-hidden="true"
            onClick={() => setMobileOpen(false)}
          />
          <nav
            id="mobile-navigation-drawer"
            aria-label="Mobile navigation"
            className="fixed inset-x-0 top-16 z-50 max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-border bg-white shadow-xl md:top-[110px]"
          >
            <div className="container-page flex flex-col gap-1 py-4">
              {NAV_LINKS.map((link) => {
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "rounded-xl px-4 py-3 text-[15px] transition-colors",
                      active
                        ? "bg-teal-50 font-semibold text-teal-700"
                        : "font-medium text-ink-secondary hover:bg-surface-subtle hover:text-navy-950"
                    )}
                  >
                    {link.label}
                  </Link>
                );
              })}

              <div className="mt-3 flex flex-col gap-2.5 border-t border-border pt-4 pb-2">
                <Link
                  href="/contact#enquiry"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-navy-950 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-teal-700"
                >
                  <CalendarCheck className="h-4 w-4 text-cyan-300" aria-hidden="true" />
                  <span>Book an Appointment</span>
                </Link>
                <a
                  href={CLINIC.contact.phoneHref}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-surface-subtle px-5 py-3 text-sm font-semibold text-navy-950 transition-colors hover:bg-teal-50"
                >
                  <Phone className="h-4 w-4 text-teal-700" aria-hidden="true" />
                  <span>Call {CLINIC.contact.phoneDisplay}</span>
                </a>
                <a
                  href={CLINIC.google.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2 text-xs font-medium text-ink-muted hover:text-navy-950"
                >
                  <MapPin className="h-3.5 w-3.5 text-teal-700" aria-hidden="true" />
                  <span>Get Directions — Siriyalapeta, Vizianagaram</span>
                </a>
              </div>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
