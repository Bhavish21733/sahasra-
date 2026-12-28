"use client";

import React, { useEffect, useMemo, useState } from "react";
import { usePathname } from "next/navigation";
import { ChevronDown, MessageCircle, X } from "lucide-react";
import { CLINIC } from "@/data/clinic";
import { getVisibleServices } from "@/data/services";

const POPUP_DISMISSED_KEY = "sahasra_whatsapp_popup_dismissed";
const DEFAULT_WHATSAPP_NUMBER =
  CLINIC.contact.whatsappNumber || "917396667914";

/**
 * Triggers once per tab session after the visitor scrolls past 60% of the page.
 * Submits directly to WhatsApp with Name, Mobile, Service (including "Other"),
 * and optional message. Suppressed on /contact.
 */
export function ScrollWhatsAppPopup() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [service, setService] = useState("General Dental Check-ups");
  const [otherService, setOtherService] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const serviceOptions = useMemo(() => {
    const names = getVisibleServices().map((s) => s.name);
    return [...names, "Other"];
  }, []);

  useEffect(() => {
    if (pathname === "/contact") return;
    try {
      if (window.sessionStorage.getItem(POPUP_DISMISSED_KEY) === "1") {
        return;
      }
    } catch {
      // Ignore storage access restrictions
    }

    let triggered = false;
    const onScroll = () => {
      if (triggered) return;
      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - window.innerHeight;
      if (maxScroll < 300) return;
      const ratio = window.scrollY / maxScroll;
      if (ratio >= 0.6) {
        triggered = true;
        setOpen(true);
        try {
          window.sessionStorage.setItem(POPUP_DISMISSED_KEY, "1");
        } catch {
          // Ignore storage error
        }
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const handleClose = () => {
    setOpen(false);
    try {
      window.sessionStorage.setItem(POPUP_DISMISSED_KEY, "1");
    } catch {
      // Ignore
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    const trimmedName = name.trim();
    const digits = mobile.replace(/\D/g, "");
    if (trimmedName.length < 2) {
      setError("Please enter your name.");
      return;
    }
    if (digits.length < 10 || digits.length > 13) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }

    const chosenService =
      service === "Other" && otherService.trim()
        ? `Other (${otherService.trim()})`
        : service;

    const lines = [
      `Hello ${CLINIC.name},`,
      `I would like to enquire about an appointment.`,
      ``,
      `Name: ${trimmedName}`,
      `Mobile: ${mobile.trim()}`,
      `Service: ${chosenService}`,
      ...(message.trim() ? [`Message: ${message.trim()}`] : []),
    ];

    const waUrl = `https://wa.me/${DEFAULT_WHATSAPP_NUMBER}?text=${encodeURIComponent(
      lines.join("\n")
    )}`;

    window.open(waUrl, "_blank", "noopener,noreferrer");
    setSubmitted(true);
  };

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="wa-popup-title"
      className="fixed inset-0 z-[120] flex items-center justify-center bg-navy-950/65 p-4 backdrop-blur-sm"
      onClick={handleClose}
    >
      <div
        className="relative w-full max-w-md overflow-hidden rounded-3xl border border-border bg-white shadow-[0_28px_80px_-20px_rgba(7,36,72,0.5)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top brand header */}
        <div className="relative bg-gradient-to-r from-navy-950 via-navy-900 to-teal-700 px-6 py-5 text-white">
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close appointment popup"
            className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/12 text-white transition-colors hover:bg-white/25"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
          <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-cyan-300">
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Quick WhatsApp Enquiry</span>
          </p>
          <h2
            id="wa-popup-title"
            className="font-display mt-1.5 pr-8 text-2xl font-extrabold leading-tight text-white"
          >
            Book Your Consultation
          </h2>
          <p className="mt-1 text-xs text-sky-100/90">
            Send your details directly to {CLINIC.shortName} on WhatsApp.
          </p>
        </div>

        {/* Form body */}
        <div className="p-6">
          {submitted ? (
            <div className="space-y-4 py-4 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 ring-1 ring-emerald-200">
                <MessageCircle className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="font-display text-lg font-bold text-navy-950">
                Opening WhatsApp…
              </h3>
              <p className="text-sm leading-relaxed text-ink-secondary">
                Your enquiry details are pre-filled in WhatsApp. Please tap send there so our team can confirm your slot.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="inline-flex h-11 w-full items-center justify-center rounded-full bg-navy-950 text-sm font-bold text-white hover:bg-teal-700"
              >
                Close
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div>
                <label
                  htmlFor="wa-name"
                  className="block text-xs font-bold uppercase tracking-[0.06em] text-navy-950"
                >
                  Name <span className="text-teal-700">*</span>
                </label>
                <input
                  id="wa-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  className="mt-1 block h-11 w-full rounded-xl border border-border-strong bg-white px-3.5 text-sm text-ink placeholder:text-ink-muted/70 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
                />
              </div>

              <div>
                <label
                  htmlFor="wa-mobile"
                  className="block text-xs font-bold uppercase tracking-[0.06em] text-navy-950"
                >
                  Mobile Number <span className="text-teal-700">*</span>
                </label>
                <input
                  id="wa-mobile"
                  type="tel"
                  required
                  inputMode="tel"
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  placeholder="e.g. 98765 43210"
                  className="mt-1 block h-11 w-full rounded-xl border border-border-strong bg-white px-3.5 text-sm text-ink placeholder:text-ink-muted/70 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
                />
              </div>

              <div>
                <label
                  htmlFor="wa-service"
                  className="block text-xs font-bold uppercase tracking-[0.06em] text-navy-950"
                >
                  Service
                </label>
                <div className="relative mt-1">
                  <select
                    id="wa-service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="clinic-select block h-11 w-full rounded-xl border border-border-strong bg-white pl-3.5 pr-9 text-sm text-ink focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
                  >
                    {serviceOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
                    aria-hidden="true"
                  />
                </div>
              </div>

              {service === "Other" && (
                <div>
                  <label
                    htmlFor="wa-other-service"
                    className="block text-xs font-bold uppercase tracking-[0.06em] text-navy-950"
                  >
                    Specify Service (Optional)
                  </label>
                  <input
                    id="wa-other-service"
                    type="text"
                    value={otherService}
                    onChange={(e) => setOtherService(e.target.value)}
                    placeholder="Briefly mention your dental concern"
                    className="mt-1 block h-11 w-full rounded-xl border border-border-strong bg-white px-3.5 text-sm text-ink placeholder:text-ink-muted/70 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
                  />
                </div>
              )}

              <div>
                <label
                  htmlFor="wa-message"
                  className="block text-xs font-bold uppercase tracking-[0.06em] text-navy-950"
                >
                  Message <span className="font-normal text-ink-muted">(Optional)</span>
                </label>
                <textarea
                  id="wa-message"
                  rows={2}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Preferred day or brief question"
                  className="mt-1 block w-full resize-none rounded-xl border border-border-strong bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/70 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
                />
              </div>

              {error && (
                <p role="alert" className="text-xs font-semibold text-red-700">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-emerald-600 px-6 text-sm font-bold text-white shadow-sm transition-colors hover:bg-emerald-700"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Send Enquiry on WhatsApp</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
