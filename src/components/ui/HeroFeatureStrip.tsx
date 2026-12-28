import React from "react";
import {
  BookOpen,
  CalendarCheck,
  Camera,
  ClipboardList,
  Filter,
  HeartHandshake,
  Layers,
  Lock,
  MapPin,
  Maximize2,
  MessageSquareText,
  Phone,
  ShieldCheck,
  Sparkles,
  Stethoscope,
} from "lucide-react";
import { cn } from "@/lib/utils";

export type HeroFeatureIconName =
  | "tooth"
  | "stethoscope"
  | "shield"
  | "heart"
  | "message"
  | "map"
  | "phone"
  | "calendar"
  | "layers"
  | "clipboard"
  | "book"
  | "sparkles"
  | "camera"
  | "filter"
  | "expand"
  | "lock";

export interface HeroFeatureItem {
  top: string;
  bottom: string;
  icon: HeroFeatureIconName;
}

interface HeroFeatureStripProps {
  items: HeroFeatureItem[];
  className?: string;
}

function renderIcon(name: HeroFeatureIconName) {
  const cls = "h-5 w-5 text-cyan-300";
  switch (name) {
    case "tooth":
      return (
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className={cls}
        >
          <path
            d="M12 3.25C8.55 3.25 6.2 5.45 6.2 8.7C6.2 10.65 6.85 12.1 7.42 13.7C8.1 15.6 8.35 19.65 9.95 20.55C10.95 21.12 11.42 17.5 12 17.5C12.58 17.5 13.05 21.12 14.05 20.55C15.65 19.65 15.9 15.6 16.58 13.7C17.15 12.1 17.8 10.65 17.8 8.7C17.8 5.45 15.45 3.25 12 3.25Z"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M9.2 8.7C9.9 9.9 10.95 10.5 12.05 10.5C13.2 10.5 14.15 10 14.85 9.05"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
        </svg>
      );
    case "stethoscope":
      return <Stethoscope className={cls} aria-hidden="true" />;
    case "shield":
      return <ShieldCheck className={cls} aria-hidden="true" />;
    case "heart":
      return <HeartHandshake className={cls} aria-hidden="true" />;
    case "message":
      return <MessageSquareText className={cls} aria-hidden="true" />;
    case "map":
      return <MapPin className={cls} aria-hidden="true" />;
    case "phone":
      return <Phone className={cls} aria-hidden="true" />;
    case "calendar":
      return <CalendarCheck className={cls} aria-hidden="true" />;
    case "layers":
      return <Layers className={cls} aria-hidden="true" />;
    case "clipboard":
      return <ClipboardList className={cls} aria-hidden="true" />;
    case "book":
      return <BookOpen className={cls} aria-hidden="true" />;
    case "sparkles":
      return <Sparkles className={cls} aria-hidden="true" />;
    case "camera":
      return <Camera className={cls} aria-hidden="true" />;
    case "filter":
      return <Filter className={cls} aria-hidden="true" />;
    case "expand":
      return <Maximize2 className={cls} aria-hidden="true" />;
    case "lock":
      return <Lock className={cls} aria-hidden="true" />;
  }
}

/**
 * Refined hero icon strip modeled on the user's uploaded reference:
 * - Soft rounded icon box + 2-line bold label + subtle vertical dividers
 * - Mobile (< sm): strictly 2 items side-by-side cleanly under the CTAs
 * - Tablet/Desktop (sm+): all 3 items in a single horizontal row
 */
export function HeroFeatureStrip({ items, className }: HeroFeatureStripProps) {
  const displayItems = items.slice(0, 3);
  if (displayItems.length === 0) return null;

  return (
    <ul
      aria-label="Clinic highlights"
      className={cn(
        "mt-7 grid grid-cols-2 items-center gap-x-4 sm:mt-8 sm:flex sm:flex-nowrap sm:items-center sm:gap-0",
        className
      )}
    >
      {displayItems.map((item, idx) => (
        <React.Fragment key={`${item.top}-${item.bottom}`}>
          {idx > 0 && (
            <li
              aria-hidden="true"
              className={cn(
                "mx-5 hidden h-9 w-px shrink-0 bg-white/25 sm:block",
                idx >= 2 ? "sm:block" : ""
              )}
            />
          )}
          <li
            className={cn(
              "flex min-w-0 items-center gap-3",
              idx === 1 && "border-l border-white/25 pl-4 sm:border-l-0 sm:pl-0",
              idx >= 2 && "hidden sm:flex"
            )}
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-sky-300/18 ring-1 ring-cyan-300/35 backdrop-blur-sm">
              {renderIcon(item.icon)}
            </span>
            <span className="flex min-w-0 flex-col leading-[1.2] text-[13px] font-bold text-white sm:text-[13.5px]">
              <span className="truncate">{item.top}</span>
              <span className="truncate text-sky-100/92">{item.bottom}</span>
            </span>
          </li>
        </React.Fragment>
      ))}
    </ul>
  );
}
