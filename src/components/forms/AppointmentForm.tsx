"use client";

import React, { useMemo, useState } from "react";
import { AlertCircle, CalendarCheck, CheckCircle2, ChevronDown, Loader2, Phone } from "lucide-react";
import { CLINIC } from "@/data/clinic";
import { getVisibleServices } from "@/data/services";
import { getTodayIsoDate } from "@/lib/utils";

interface FormState {
  patientName: string;
  phone: string;
  preferredDate: string;
  serviceOfInterest: string;
  message: string;
  botField: string;
}

type FieldErrors = Partial<Record<keyof FormState, string>>;

const INITIAL_STATE: FormState = {
  patientName: "",
  phone: "",
  preferredDate: "",
  serviceOfInterest: "General Consultation",
  message: "",
  botField: "",
};

function validateForm(values: FormState): FieldErrors {
  const errors: FieldErrors = {};

  if (!values.patientName.trim() || values.patientName.trim().length < 2) {
    errors.patientName = "Please enter your full name.";
  }

  const digits = values.phone.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 13) {
    errors.phone = "Please enter a valid 10-digit mobile or contact number.";
  }

  if (values.preferredDate) {
    const today = getTodayIsoDate();
    if (values.preferredDate < today) {
      errors.preferredDate = "Please choose today or a future date.";
    }
  }

  if (values.message.length > 1000) {
    errors.message = "Please keep your message under 1,000 characters.";
  }

  return errors;
}

export function AppointmentForm() {
  const [values, setValues] = useState<FormState>(INITIAL_STATE);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [submitError, setSubmitError] = useState<string>("");

  const minDate = useMemo(() => getTodayIsoDate(), []);
  const serviceOptions = useMemo(() => {
    const list = getVisibleServices().map((s) => s.name);
    return [
      "General Consultation",
      ...list.filter((n) => n !== "General Dental Check-ups"),
      "Other / Not sure yet",
    ];
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormState]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitError("");

    // Honeypot check — silently treat spam bot submissions as complete
    if (values.botField.trim() !== "") {
      setStatus("success");
      setValues(INITIAL_STATE);
      return;
    }

    const validationErrors = validateForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      const firstKey = Object.keys(validationErrors)[0];
      const fieldEl = document.getElementById(`enquiry-${firstKey}`);
      fieldEl?.focus();
      return;
    }

    setStatus("submitting");

    const payload = new URLSearchParams({
      "form-name": "appointment-enquiry",
      "bot-field": values.botField,
      patientName: values.patientName.trim(),
      phone: values.phone.trim(),
      preferredDate: values.preferredDate || "Flexible",
      serviceOfInterest: values.serviceOfInterest,
      message: values.message.trim(),
    });

    try {
      const response = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: payload.toString(),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      setStatus("success");
      setValues(INITIAL_STATE);
    } catch {
      setStatus("error");
      setSubmitError(
        `We could not send your enquiry right now. Please call the clinic directly on ${CLINIC.contact.phoneDisplay} so our team can assist you.`
      );
    }
  };

  if (status === "success") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-2xl border border-teal-600/25 bg-teal-50/70 p-6 sm:p-8"
      >
        <div className="flex items-start gap-3.5">
          <CheckCircle2
            className="mt-0.5 h-6 w-6 shrink-0 text-teal-700"
            aria-hidden="true"
          />
          <div>
            <h3 className="text-lg font-semibold text-navy-950">
              Enquiry Received — Confirmation Pending
            </h3>
            <p className="mt-2 text-[15px] leading-relaxed text-ink-secondary">
              Thank you for contacting {CLINIC.name}. Please note that submitting this form{" "}
              <strong className="font-semibold text-navy-950">
                does not automatically confirm an appointment
              </strong>
              . The clinic team must contact you to confirm an available date and time.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={CLINIC.contact.phoneHref}
                className="inline-flex items-center gap-2 rounded-xl bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-800"
              >
                <Phone className="h-4 w-4 text-cyan-300" aria-hidden="true" />
                <span>Call {CLINIC.contact.phoneDisplay}</span>
              </a>
              <button
                type="button"
                onClick={() => setStatus("idle")}
                className="inline-flex items-center rounded-xl border border-border bg-white px-4 py-2.5 text-sm font-semibold text-navy-900 transition-colors hover:bg-surface-subtle"
              >
                Send Another Enquiry
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      name="appointment-enquiry"
      method="POST"
      data-netlify="true"
      netlify-honeypot="bot-field"
      onSubmit={handleSubmit}
      noValidate
      className="space-y-5"
    >
      <input type="hidden" name="form-name" value="appointment-enquiry" />

      {/* Accessible honeypot field for spam protection */}
      <p className="hidden" aria-hidden="true">
        <label>
          Leave this field blank:{" "}
          <input
            type="text"
            name="botField"
            tabIndex={-1}
            autoComplete="off"
            value={values.botField}
            onChange={handleChange}
          />
        </label>
      </p>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="enquiry-patientName"
            className="block text-sm font-semibold text-navy-950"
          >
            Patient Name <span className="text-teal-700" aria-hidden="true">*</span>
          </label>
          <input
            id="enquiry-patientName"
            name="patientName"
            type="text"
            required
            autoComplete="name"
            value={values.patientName}
            onChange={handleChange}
            aria-invalid={Boolean(errors.patientName)}
            aria-describedby={errors.patientName ? "error-patientName" : undefined}
            placeholder="Your full name"
            className="mt-1.5 block w-full rounded-xl border border-border-strong bg-white px-4 py-3 text-[15px] text-ink placeholder:text-ink-muted/70 transition-colors focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
          />
          {errors.patientName && (
            <p id="error-patientName" role="alert" className="mt-1.5 text-xs font-medium text-red-700">
              {errors.patientName}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="enquiry-phone"
            className="block text-sm font-semibold text-navy-950"
          >
            Contact Number <span className="text-teal-700" aria-hidden="true">*</span>
          </label>
          <input
            id="enquiry-phone"
            name="phone"
            type="tel"
            required
            inputMode="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={handleChange}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "error-phone" : undefined}
            placeholder="e.g. 98765 43210"
            className="mt-1.5 block w-full rounded-xl border border-border-strong bg-white px-4 py-3 text-[15px] text-ink placeholder:text-ink-muted/70 transition-colors focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
          />
          {errors.phone && (
            <p id="error-phone" role="alert" className="mt-1.5 text-xs font-medium text-red-700">
              {errors.phone}
            </p>
          )}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="enquiry-preferredDate"
            className="block text-sm font-semibold text-navy-950"
          >
            Preferred Appointment Date
          </label>
          <input
            id="enquiry-preferredDate"
            name="preferredDate"
            type="date"
            min={minDate}
            value={values.preferredDate}
            onChange={handleChange}
            aria-invalid={Boolean(errors.preferredDate)}
            aria-describedby={
              errors.preferredDate ? "error-preferredDate" : "hint-preferredDate"
            }
            className="mt-1.5 block h-[50px] w-full rounded-xl border border-border-strong bg-white px-4 text-[15px] text-ink transition-colors focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
          />
          <p id="hint-preferredDate" className="mt-1.5 text-xs text-ink-muted">
            Optional. Subject to clinic confirmation.
          </p>
          {errors.preferredDate && (
            <p id="error-preferredDate" role="alert" className="mt-1 text-xs font-medium text-red-700">
              {errors.preferredDate}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="enquiry-serviceOfInterest"
            className="block text-sm font-semibold text-navy-950"
          >
            Service of Interest
          </label>
          <div className="relative mt-1.5">
            <select
              id="enquiry-serviceOfInterest"
              name="serviceOfInterest"
              value={values.serviceOfInterest}
              onChange={handleChange}
              className="clinic-select block h-[50px] w-full overflow-hidden rounded-xl border border-border-strong bg-white pl-4 pr-10 text-[15px] text-ink transition-colors focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
            >
              {serviceOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>

      <div>
        <label
          htmlFor="enquiry-message"
          className="block text-sm font-semibold text-navy-950"
        >
          Message
        </label>
        <textarea
          id="enquiry-message"
          name="message"
          rows={4}
          maxLength={1000}
          value={values.message}
          onChange={handleChange}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "error-message" : "hint-message"}
          placeholder="Let us know your preferred time window or general enquiry."
          className="mt-1.5 block w-full resize-y rounded-xl border border-border-strong bg-white px-4 py-3 text-[15px] text-ink placeholder:text-ink-muted/70 transition-colors focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
        />
        <p id="hint-message" className="mt-1.5 text-xs text-ink-muted">
          Please avoid sharing sensitive personal medical records through this form.
        </p>
        {errors.message && (
          <p id="error-message" role="alert" className="mt-1 text-xs font-medium text-red-700">
            {errors.message}
          </p>
        )}
      </div>

      {status === "error" && submitError && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <p>{submitError}</p>
        </div>
      )}

      <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-navy-900 px-7 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-navy-800 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Sending Enquiry…</span>
            </>
          ) : (
            <>
              <CalendarCheck className="h-4 w-4 text-cyan-300" aria-hidden="true" />
              <span>Request Appointment</span>
            </>
          )}
        </button>

        <p className="text-xs leading-relaxed text-ink-muted sm:max-w-[17rem] sm:text-right">
          Your appointment is confirmed only after the clinic responds to your request.
        </p>
      </div>
    </form>
  );
}
