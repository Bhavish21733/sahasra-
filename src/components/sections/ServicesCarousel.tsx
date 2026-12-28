"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import type { DentalService } from "@/data/services";

interface ServicesCarouselProps {
  services: DentalService[];
  intervalMs?: number;
}

/**
 * Clean, button-free snap-aligned auto-scrolling carousel:
 * - Desktop (>=1024px): exactly 3 full aligned cards inside container-page
 * - Tablet (640-1023px): exactly 2 full aligned cards
 * - Mobile (<640px): exactly 1 full aligned card
 * Slides smoothly by exactly 1 card per interval — never cuts text mid-word at rest.
 */
export function ServicesCarousel({
  services,
  intervalMs = 3400,
}: ServicesCarouselProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(false);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el || services.length === 0) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      if (pausedRef.current || !el) return;
      const cards = el.querySelectorAll<HTMLElement>("[data-svc-card]");
      if (cards.length <= 1) return;

      const visibleCols =
        window.innerWidth >= 1024 ? 3 : window.innerWidth >= 640 ? 2 : 1;
      const maxStart = Math.max(0, cards.length - visibleCols);

      // Sync index with manual scroll if user swiped
      const currentLeft = el.scrollLeft;
      let nearest = 0;
      let minDiff = Number.POSITIVE_INFINITY;
      cards.forEach((c, i) => {
        const diff = Math.abs(c.offsetLeft - currentLeft);
        if (diff < minDiff) {
          minDiff = diff;
          nearest = i;
        }
      });

      const nextIndex = nearest >= maxStart ? 0 : nearest + 1;
      const target = cards[nextIndex];
      if (!target) return;

      el.scrollTo({
        left: target.offsetLeft,
        behavior: "smooth",
      });
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [services.length, intervalMs]);

  return (
    <div
      ref={scrollerRef}
      onMouseEnter={() => {
        pausedRef.current = true;
      }}
      onMouseLeave={() => {
        pausedRef.current = false;
      }}
      onTouchStart={() => {
        pausedRef.current = true;
      }}
      onTouchEnd={() => {
        pausedRef.current = false;
      }}
      onFocusCapture={() => {
        pausedRef.current = true;
      }}
      onBlurCapture={() => {
        pausedRef.current = false;
      }}
      aria-label="Dental services carousel"
      className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2 lg:gap-6"
    >
      {services.map((service) => (
        <article
          key={service.id}
          data-svc-card
          className="group flex w-full shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-border bg-white shadow-[0_6px_22px_-16px_rgba(7,36,72,0.18)] transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-600/40 hover:shadow-[0_16px_36px_-18px_rgba(22,104,184,0.24)] sm:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-3rem)/3)]"
        >
          <Link
            href={`/services#${service.slug}`}
            className="relative block aspect-[16/10] overflow-hidden bg-surface-tinted"
            aria-label={`Explore ${service.name}`}
          >
            <Image
              src={service.image.src}
              alt={service.image.alt}
              fill
              sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
            />
            <span
              aria-hidden="true"
              className="absolute bottom-3 left-3 flex h-9 w-9 items-center justify-center rounded-xl bg-white/95 text-teal-700 shadow-sm ring-1 ring-teal-600/15 backdrop-blur-sm transition-colors group-hover:bg-teal-700 group-hover:text-white"
            >
              <ServiceIcon name={service.iconName} className="h-4 w-4" />
            </span>
          </Link>

          <div className="flex flex-1 flex-col p-5 sm:p-6">
            <h3 className="text-[18px] font-bold tracking-[-0.015em] text-navy-950">
              <Link
                href={`/services#${service.slug}`}
                className="transition-colors group-hover:text-teal-700"
              >
                {service.name}
              </Link>
            </h3>

            <p className="mt-2 line-clamp-2 flex-1 text-[14.5px] leading-relaxed text-ink-secondary">
              {service.shortDescription}
            </p>

            <div className="mt-4 flex items-center justify-between border-t border-border/70 pt-3.5">
              <Link
                href={`/services#${service.slug}`}
                className="inline-flex w-full items-center justify-between text-sm font-semibold text-teal-700 transition-colors group-hover:text-navy-950"
              >
                <span>Learn More</span>
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-surface-subtle text-navy-950 transition-colors group-hover:border-teal-700 group-hover:bg-teal-700 group-hover:text-white">
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
