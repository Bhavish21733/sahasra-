"use client";

import React, { useEffect, useRef } from "react";
import { Info, Quote, Star } from "lucide-react";
import { CLINIC, type PatientTestimonial } from "@/data/clinic";
import { cn } from "@/lib/utils";

interface ReviewsCarouselProps {
  reviews: PatientTestimonial[];
  showingSamples?: boolean;
  intervalMs?: number;
}

function GoogleBadgeIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="h-[18px] w-[18px] shrink-0"
    >
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  );
}

/**
 * Button-free, snap-aligned auto-scrolling Google Reviews carousel that loops
 * seamlessly across Desktop (3 full cards), Tablet (2 full cards), and Mobile (1 full card),
 * even when there are 3 genuine reviews — using an aria-hidden visual clone set.
 */
export function ReviewsCarousel({
  reviews,
  showingSamples = false,
  intervalMs = 3400,
}: ReviewsCarouselProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(false);
  const stepRef = useRef(0);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el || reviews.length <= 1) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    let resetTimer = 0;

    const timer = window.setInterval(() => {
      if (pausedRef.current || !el) return;
      const cards = el.querySelectorAll<HTMLElement>("[data-rev-card]");
      if (cards.length <= reviews.length) return;

      const nextIndex = stepRef.current + 1;
      const target = cards[nextIndex];
      if (!target) return;

      stepRef.current = nextIndex;
      el.scrollTo({
        left: target.offsetLeft,
        behavior: "smooth",
      });

      // After gliding onto the first cloned card (visually identical to card 0),
      // silently reset scrollLeft back to 0 so the loop is seamless & infinite.
      if (nextIndex >= reviews.length) {
        window.clearTimeout(resetTimer);
        resetTimer = window.setTimeout(() => {
          if (!el) return;
          el.scrollTo({ left: 0, behavior: "instant" });
          stepRef.current = 0;
        }, 600);
      }
    }, intervalMs);

    return () => {
      window.clearInterval(timer);
      window.clearTimeout(resetTimer);
    };
  }, [reviews.length, intervalMs]);

  const renderCard = (review: PatientTestimonial, key: string, isClone: boolean) => {
    const stars = Math.max(1, Math.min(5, Math.round(review.rating)));
    const initial = review.patientName.trim().charAt(0).toUpperCase() || "P";
    const isLong = review.quote.length > 180;

    return (
      <article
        key={key}
        data-rev-card
        aria-hidden={isClone || undefined}
        className="flex w-full shrink-0 snap-start flex-col rounded-2xl border border-border bg-white p-6 shadow-[0_6px_24px_-16px_rgba(7,36,72,0.16)] transition-all duration-200 hover:border-teal-600/35 hover:shadow-[0_14px_34px_-18px_rgba(22,104,184,0.22)] sm:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-3rem)/3)]"
      >
        <div className="flex items-center justify-between gap-3">
          <div
            className="flex items-center gap-0.5"
            aria-label={`${stars} out of 5 stars`}
          >
            {Array.from({ length: 5 }).map((_, starIdx) => (
              <Star
                key={starIdx}
                className={cn(
                  "h-4 w-4",
                  starIdx < stars
                    ? "fill-amber-400 text-amber-400"
                    : "fill-slate-200 text-slate-200"
                )}
                aria-hidden="true"
              />
            ))}
          </div>
          <div className="flex items-center gap-2">
            {review.isSamplePreview && (
              <span className="rounded-full bg-surface-subtle px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.06em] text-ink-muted ring-1 ring-border">
                Sample
              </span>
            )}
            <GoogleBadgeIcon />
          </div>
        </div>

        <div className="mt-4 flex flex-1 flex-col justify-between">
          <div>
            <Quote
              className="mb-2 h-5 w-5 text-cyan-400/70"
              aria-hidden="true"
            />
            <blockquote
              className={cn(
                "leading-relaxed text-ink-secondary line-clamp-4",
                review.quote.length < 75 ? "text-[16px] font-medium text-navy-900" : "text-[14.5px]"
              )}
            >
              &ldquo;{review.quote}&rdquo;
            </blockquote>
          </div>

          {isLong ? (
            <a
              href={CLINIC.google.businessProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={isClone ? -1 : undefined}
              className="mt-3 inline-flex text-xs font-semibold text-teal-700 hover:text-navy-950"
            >
              Read full review on Google &rarr;
            </a>
          ) : (
            <p className="mt-3 text-xs font-medium text-teal-700/90">
              Verified 5.0&#9733; Google review
            </p>
          )}
        </div>

        <div className="mt-4 flex items-center justify-between gap-3 border-t border-border/80 pt-4">
          <div className="flex min-w-0 items-center gap-3">
            <span
              aria-hidden="true"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-teal-600 to-navy-900 text-sm font-bold text-white"
            >
              {initial}
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-navy-950">
                {review.patientName}
              </p>
              <p className="truncate text-xs text-ink-muted">
                {review.treatmentContext ?? "Google Review"}
              </p>
            </div>
          </div>
          {review.date && (
            <span className="shrink-0 text-[11px] font-medium text-ink-muted">
              {review.date}
            </span>
          )}
        </div>
      </article>
    );
  };

  return (
    <div>
      {showingSamples && (
        <div
          role="note"
          className="mb-6 flex items-start gap-2.5 rounded-2xl border border-teal-600/20 bg-teal-50/80 px-4 py-3 text-xs leading-relaxed text-navy-900 sm:text-[13px]"
        >
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" aria-hidden="true" />
          <p>
            <strong className="font-semibold">Preview Review Layout:</strong>{" "}
            Cards below are sample placeholders demonstrating the Google Reviews carousel.
          </p>
        </div>
      )}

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
        aria-label="Google reviews carousel"
        className="no-scrollbar relative flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2 lg:gap-6"
      >
        {reviews.map((review) => renderCard(review, `orig-${review.id}`, false))}
        {reviews.map((review) => renderCard(review, `clone-${review.id}`, true))}
      </div>
    </div>
  );
}
