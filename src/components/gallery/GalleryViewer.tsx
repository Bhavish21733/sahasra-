"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Info,
  MapPin,
  Phone,
  X,
} from "lucide-react";
import {
  GALLERY_CATEGORIES,
  type GalleryCategoryId,
  type GalleryImageItem,
} from "@/data/gallery";
import { CLINIC } from "@/data/clinic";
import { cn } from "@/lib/utils";

interface GalleryViewerProps {
  images: GalleryImageItem[];
  showingSamples?: boolean;
}

export function GalleryViewer({
  images,
  showingSamples = false,
}: GalleryViewerProps) {
  const [activeCategory, setActiveCategory] = useState<GalleryCategoryId>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered =
    activeCategory === "all"
      ? images
      : images.filter((img) => img.category === activeCategory);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") {
        setLightboxIndex((curr) =>
          curr === null ? null : (curr + 1) % filtered.length
        );
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex((curr) =>
          curr === null ? null : (curr - 1 + filtered.length) % filtered.length
        );
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [lightboxIndex, filtered.length]);

  const activePhoto =
    lightboxIndex !== null ? filtered[lightboxIndex] ?? null : null;

  if (images.length === 0) {
    return (
      <div className="space-y-12">
        {/* Refined, honest presentation when clinic photography is not yet published */}
        <div className="rounded-3xl border border-border bg-surface-subtle p-8 sm:p-12">
          <div className="mx-auto max-w-2xl text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-teal-700 shadow-sm ring-1 ring-border">
              <Camera className="h-6 w-6" aria-hidden="true" />
            </div>
            <h2 className="mt-6 text-2xl font-bold tracking-[-0.02em] text-navy-950 sm:text-3xl">
              Authentic Clinic Photography Only
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-ink-secondary sm:text-base">
              We do not publish generic stock photos or artificial imagery in place of genuine clinic photographs. Official pictures of {CLINIC.name} in Siriyalapeta, Vizianagaram will be published here once approved by the clinic team.
            </p>
            <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={CLINIC.google.businessProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-navy-900 px-5 text-sm font-semibold text-white transition-colors hover:bg-navy-800"
              >
                <span>View Google Business Profile</span>
                <ExternalLink className="h-4 w-4 text-cyan-300" aria-hidden="true" />
              </a>
              <a
                href={CLINIC.contact.phoneHref}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-border-strong bg-white px-5 text-sm font-semibold text-navy-950 transition-colors hover:bg-teal-50"
              >
                <Phone className="h-4 w-4 text-teal-700" aria-hidden="true" />
                <span>Call {CLINIC.contact.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Category overview ready for genuine uploads */}
        <div>
          <h3 className="text-xl font-semibold tracking-[-0.015em] text-navy-950">
            Gallery Categories
          </h3>
          <p className="mt-2 max-w-2xl text-[15px] text-ink-secondary">
            When verified clinic photographs are added, this gallery organizes them across six sections with accessible descriptions and full-screen viewing.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {GALLERY_CATEGORIES.filter((c) => c.id !== "all").map((category) => (
              <div
                key={category.id}
                className="rounded-2xl border border-border bg-white p-6"
              >
                <h4 className="text-base font-semibold text-navy-950">
                  {category.label}
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                  {category.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-border bg-white p-6 sm:flex-row sm:items-center sm:p-7">
          <div>
            <p className="text-sm font-semibold text-navy-950">
              Planning an in-person visit in Vizianagaram?
            </p>
            <p className="mt-1 text-sm text-ink-secondary">
              {CLINIC.address.full}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={CLINIC.google.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-surface-subtle px-4 py-2.5 text-sm font-semibold text-navy-900 hover:bg-teal-50"
            >
              <MapPin className="h-4 w-4 text-teal-700" aria-hidden="true" />
              <span>Directions</span>
            </a>
            <Link
              href="/contact#enquiry"
              className="inline-flex items-center rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-teal-800"
            >
              Enquire Online
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      {showingSamples && (
        <div
          role="note"
          className="mb-8 flex items-start gap-3 rounded-2xl border border-teal-600/25 bg-teal-50/75 px-5 py-4 text-sm leading-relaxed text-navy-900"
        >
          <Info
            className="mt-0.5 h-5 w-5 shrink-0 text-teal-700"
            aria-hidden="true"
          />
          <p>
            <strong className="font-semibold">Illustrative Preview Gallery:</strong>{" "}
            Images below are representative showcase visuals demonstrating the gallery layout, category filtering, and lightbox viewer. They are{" "}
            <strong className="font-semibold">not</strong> photographs of {CLINIC.name}—genuine clinic photos will replace them once approved by the clinic owner.
          </p>
        </div>
      )}

      {/* Category filter tabs */}
      <div
        role="tablist"
        aria-label="Filter gallery photographs by category"
        className="flex flex-wrap gap-2"
      >
        {GALLERY_CATEGORIES.map((category) => {
          const count =
            category.id === "all"
              ? images.length
              : images.filter((i) => i.category === category.id).length;
          if (category.id !== "all" && count === 0) return null;
          const active = activeCategory === category.id;

          return (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                setActiveCategory(category.id);
                setLightboxIndex(null);
              }}
              className={cn(
                "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                active
                  ? "border-navy-900 bg-navy-900 text-white"
                  : "border-border bg-white text-ink-secondary hover:border-teal-600/40 hover:text-navy-950"
              )}
            >
              {category.label}
              <span className={cn("ml-1.5 text-xs", active ? "text-cyan-300" : "text-ink-muted")}>
                ({count})
              </span>
            </button>
          );
        })}
      </div>

      {/* Responsive gallery grid */}
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((photo, index) => (
          <figure
            key={photo.id}
            className="group overflow-hidden rounded-2xl border border-border bg-white shadow-[0_1px_2px_rgba(8,26,48,0.04)]"
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(index)}
              className="relative block aspect-[4/3] w-full overflow-hidden bg-surface-subtle text-left focus-visible:outline-offset-[-3px]"
              aria-label={`View larger photograph: ${photo.title}`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </button>
            <figcaption className="flex items-start justify-between gap-3 px-4 py-3.5">
              <div>
                <p className="text-sm font-semibold text-navy-950">{photo.title}</p>
                {photo.caption && (
                  <p className="mt-0.5 text-xs text-ink-muted">{photo.caption}</p>
                )}
              </div>
              {photo.isSampleShowcase && (
                <span className="shrink-0 rounded-full bg-surface-subtle px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.06em] text-ink-muted ring-1 ring-border">
                  Preview
                </span>
              )}
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Accessible Lightbox modal */}
      {activePhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-navy-950/92 p-4 backdrop-blur-sm sm:p-8"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            aria-label="Close photograph viewer"
            className="absolute right-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 sm:right-6 sm:top-6"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>

          {filtered.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous photograph"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex((lightboxIndex - 1 + filtered.length) % filtered.length);
                }}
                className="absolute left-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 sm:left-6"
              >
                <ChevronLeft className="h-6 w-6" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Next photograph"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex((lightboxIndex + 1) % filtered.length);
                }}
                className="absolute right-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 sm:right-6"
              >
                <ChevronRight className="h-6 w-6" aria-hidden="true" />
              </button>
            </>
          )}

          <div
            className="relative w-full max-w-4xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-navy-900">
              <Image
                src={activePhoto.src}
                alt={activePhoto.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 960px"
                className="object-contain"
                priority
              />
            </div>
            <div className="mt-4 flex flex-col items-start justify-between gap-2 text-white sm:flex-row sm:items-center">
              <div>
                <p className="text-base font-semibold">{activePhoto.title}</p>
                {activePhoto.caption && (
                  <p className="text-sm text-slate-300">{activePhoto.caption}</p>
                )}
              </div>
              <p className="text-xs text-slate-300">
                {lightboxIndex + 1} / {filtered.length}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
