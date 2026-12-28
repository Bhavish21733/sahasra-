import React from "react";
import {
  Anchor,
  Baby,
  Component,
  Crown,
  HeartPulse,
  Layers,
  Scissors,
  ShieldPlus,
  Smile,
  Sparkles,
  Stethoscope,
  Sun,
} from "lucide-react";
import type { ServiceIconName } from "@/data/services";

interface ServiceIconProps {
  name: ServiceIconName;
  className?: string;
}

const ICONS: Record<ServiceIconName, React.ComponentType<{ className?: string }>> = {
  stethoscope: Stethoscope,
  sparkles: Sparkles,
  "shield-plus": ShieldPlus,
  layers: Layers,
  scissors: Scissors,
  crown: Crown,
  anchor: Anchor,
  smile: Smile,
  sun: Sun,
  baby: Baby,
  "heart-pulse": HeartPulse,
  component: Component,
};

export function ServiceIcon({ name, className = "h-5 w-5" }: ServiceIconProps) {
  const Icon = ICONS[name] ?? Stethoscope;
  return <Icon className={className} aria-hidden="true" />;
}
