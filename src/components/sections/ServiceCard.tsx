import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import type { DentalService } from "@/data/services";

interface ServiceCardProps {
  service: DentalService;
}

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-white shadow-[0_1px_2px_rgba(8,26,48,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-600/35 hover:shadow-[0_16px_36px_-20px_rgba(12,41,75,0.24)]">
      <Link
        href={`/services#${service.slug}`}
        className="relative block aspect-[16/10] overflow-hidden bg-surface-subtle"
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
          className="absolute bottom-3 left-3 flex h-10 w-10 items-center justify-center rounded-xl bg-white/95 text-teal-700 shadow-sm ring-1 ring-border/80 backdrop-blur-sm transition-colors group-hover:bg-teal-600 group-hover:text-white group-hover:ring-teal-600"
        >
          <ServiceIcon name={service.iconName} className="h-4.5 w-4.5" />
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-lg font-semibold tracking-[-0.015em] text-navy-950">
          <Link
            href={`/services#${service.slug}`}
            className="transition-colors group-hover:text-teal-700"
          >
            {service.name}
          </Link>
        </h3>

        <p className="mt-2 flex-1 text-[15px] leading-relaxed text-ink-secondary">
          {service.shortDescription}
        </p>

        <div className="mt-5 border-t border-border/70 pt-4">
          <Link
            href={`/services#${service.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 transition-colors hover:text-navy-900"
          >
            <span>Learn more</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}
