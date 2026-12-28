import React from "react";
import Image from "next/image";
import { CLINIC } from "@/data/clinic";
import { cn } from "@/lib/utils";

interface ClinicLogoProps {
  variant?: "dark" | "light";
  compact?: boolean;
  className?: string;
}

export function ClinicLogo({
  variant = "dark",
  className,
}: ClinicLogoProps) {
  const isLight = variant === "light";

  return (
    <span className={cn("inline-flex items-center select-none", className)}>
      <Image
        src={
          isLight
            ? "/images/sahasra-logo-white.webp"
            : "/images/sahasra-logo.webp"
        }
        alt={CLINIC.name}
        width={isLight ? 1706 : 1521}
        height={isLight ? 580 : 503}
        priority={!isLight}
        className={cn(
          "w-auto object-contain",
          isLight ? "h-12 sm:h-14" : "h-10 sm:h-12"
        )}
      />
    </span>
  );
}
