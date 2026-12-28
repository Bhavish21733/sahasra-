import React from "react";
import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";

export interface AccordionLink {
  label: string;
  href: string;
}

export interface AccordionItem {
  id?: string;
  question: string;
  answer: string;
  links?: AccordionLink[];
}

interface FaqAccordionProps {
  items: AccordionItem[];
  name?: string;
}

export function FaqAccordion({ items }: FaqAccordionProps) {
  return (
    <div className="divide-y divide-border rounded-3xl border border-border bg-white shadow-[0_8px_28px_-20px_rgba(7,36,72,0.16)]">
      {items.map((item, idx) => (
        <details
          key={item.id ?? `${item.question}-${idx}`}
          className="group"
        >
          <summary className="flex cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left text-[15px] font-semibold text-navy-950 transition-colors hover:bg-surface-subtle/70 sm:px-7 sm:text-[15.5px]">
            <span>{item.question}</span>
            <span
              aria-hidden="true"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border bg-surface-subtle text-teal-700 transition-transform duration-200 group-open:rotate-45 group-open:border-teal-600/30 group-open:bg-teal-50"
            >
              <Plus className="h-4 w-4" />
            </span>
          </summary>
          <div className="px-6 pb-6 pr-8 text-[14.5px] leading-relaxed text-ink-secondary sm:px-7 sm:pr-14 sm:text-[15px]">
            <p>{item.answer}</p>
            {item.links && item.links.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {item.links.map((link) => (
                  <Link
                    key={`${link.href}-${link.label}`}
                    href={link.href}
                    className="inline-flex items-center gap-1 rounded-full border border-border bg-surface-subtle px-3 py-1.5 text-xs font-semibold text-teal-700 transition-colors hover:border-teal-600/40 hover:bg-teal-50 hover:text-navy-950"
                  >
                    <span>{link.label}</span>
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            )}
          </div>
        </details>
      ))}
    </div>
  );
}
