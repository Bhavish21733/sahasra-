import React from "react";
import { ExternalLink, MapPin, Navigation } from "lucide-react";
import { CLINIC } from "@/data/clinic";

export function ClinicMapEmbed() {
  return (
    <div className="overflow-hidden rounded-3xl border border-border bg-white shadow-[0_12px_36px_-22px_rgba(7,36,72,0.18)]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-surface-subtle px-5 py-4 sm:px-6">
        <div className="flex items-center gap-2.5 text-sm font-bold text-navy-950">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-teal-700 ring-1 ring-border">
            <MapPin className="h-4 w-4" aria-hidden="true" />
          </span>
          <span>
            {CLINIC.name} — {CLINIC.address.locality}, {CLINIC.address.city}
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <a
            href={CLINIC.google.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-navy-950 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-teal-700"
          >
            <Navigation className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
            <span>Get Directions</span>
          </a>
          <a
            href={CLINIC.google.mapsSearchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-border-strong bg-white px-4 py-2 text-xs font-semibold text-navy-950 transition-colors hover:border-teal-700 hover:text-teal-700"
          >
            <span>Open in Maps</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
      <div className="relative aspect-[4/3] w-full bg-surface-tinted sm:aspect-[16/9] lg:aspect-[21/9]">
        <iframe
          title={`Google Map location for ${CLINIC.name}`}
          src={CLINIC.google.mapsEmbedUrl}
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          className="h-full w-full"
        />
      </div>
    </div>
  );
}
