import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { JsonLd } from "./JsonLd";
import { buildBreadcrumbSchema, type BreadcrumbItem } from "@/lib/schema";
import { cn } from "@/lib/utils";

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  variant?: "light" | "dark";
  className?: string;
}

export function Breadcrumbs({
  items,
  variant = "light",
  className,
}: BreadcrumbsProps) {
  const isDark = variant === "dark";

  return (
    <>
      <JsonLd data={buildBreadcrumbSchema(items)} />
      <nav aria-label="Breadcrumb" className={cn("text-sm", className)}>
        <ol className="flex flex-wrap items-center gap-1.5">
          {items.map((item, idx) => {
            const isLast = idx === items.length - 1;
            return (
              <li key={item.path} className="inline-flex items-center gap-1.5">
                {idx > 0 && (
                  <ChevronRight
                    className={cn(
                      "h-3.5 w-3.5 shrink-0",
                      isDark ? "text-cyan-300/70" : "text-ink-muted/70"
                    )}
                    aria-hidden="true"
                  />
                )}
                {isLast ? (
                  <span
                    aria-current="page"
                    className={cn(
                      "font-medium",
                      isDark ? "text-white" : "text-navy-900"
                    )}
                  >
                    {item.name}
                  </span>
                ) : (
                  <Link
                    href={item.path}
                    className={cn(
                      "transition-colors hover:underline underline-offset-4",
                      isDark
                        ? "text-slate-200 hover:text-white"
                        : "text-ink-muted hover:text-navy-900"
                    )}
                  >
                    {item.name}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
