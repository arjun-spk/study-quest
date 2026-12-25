"use client";

import { useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  CheckCircle2,
  Info,
  Loader2,
  RotateCcw,
  Send,
} from "lucide-react";
import {
  ENQUIRY_DESTINATIONS,
  appointmentEnquirySchema,
} from "@/lib/validation/enquiry";
import { MOTION_EASE } from "@/lib/animation/presets";

type FormValues = {
  fullName: string;
  email: string;
  phone: string;
  destination: string;
  preferredDateTime: string;
  message: string;
  website: string; // Honeypot
};

const INITIAL_VALUES: FormValues = {
  fullName: "",
  email: "",
  phone: "",
  destination: "",
  preferredDateTime: "",
  message: "",
  website: "",
};

type SubmitStatus =
  | { state: "idle" }
  | { state: "submitting" }
  | { state: "success"; message: string }
  | { state: "error"; message: string };

/**
 * Validated Appointment Enquiry Form (SRS FR-042 to FR-053).
 * - Uses shared Zod validation on both client and server.
 * - Uses Logo Crimson Red (#D61C1C / sq-crimson) strictly for validation errors.
 * - Shows genuine success ONLY after confirmed backend email delivery.
 * - Includes honeypot spam protection and clear non-auto-confirmation notice.
 */
export function AppointmentForm() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<SubmitStatus>({ state: "idle" });
  const isSubmittingRef = useRef(false);

  function updateField<K extends keyof FormValues>(key: K, value: string) {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
    if (status.state === "error") {
      setStatus({ state: "idle" });
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmittingRef.current) return;

    const parsed = appointmentEnquirySchema.safeParse(values);
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "form");
        if (!fieldErrors[key]) {
          fieldErrors[key] = issue.message;
        }
      }
      setErrors(fieldErrors);
      setStatus({
        state: "error",
        message: "Please review and correct the highlighted fields below.",
      });
      return;
    }

    isSubmittingRef.current = true;
    setErrors({});
    setStatus({ state: "submitting" });

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      const payload = (await response.json()) as {
        message?: string;
        error?: string;
        fieldErrors?: Record<string, string>;
      };

      if (!response.ok) {
        if (payload.fieldErrors) {
          setErrors(payload.fieldErrors);
        }
        setStatus({
          state: "error",
          message:
            payload.error ||
            "Your enquiry could not be submitted right now. Please try again.",
        });
        return;
      }

      setStatus({
        state: "success",
        message:
          payload.message ||
          "Your consultation enquiry has been delivered to Study Quest.",
      });
      setValues(INITIAL_VALUES);
    } catch {
      setStatus({
        state: "error",
        message:
          "Network error while sending your enquiry. Please check your connection and try again, or call 056-590772, 9855013794, or 9855014531.",
      });
    } finally {
      isSubmittingRef.current = false;
    }
  }

  function inputClass(fieldName: keyof FormValues) {
    const hasError = Boolean(errors[fieldName]);
    return `mt-1.5 w-full rounded-xl border bg-sq-white px-4 py-3 text-sm text-sq-navy transition-all placeholder:text-sq-navy/40 focus:outline-none focus:ring-2 ${
      hasError
        ? "border-sq-crimson focus:border-sq-crimson focus:ring-sq-crimson/20"
        : "border-sq-ice focus:border-sq-cobalt focus:ring-sq-cobalt/20"
    }`;
  }

  if (status.state === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.35, ease: MOTION_EASE.outExpo }}
        className="rounded-3xl border border-emerald-200 bg-sq-white p-8 text-center shadow-sq-card sm:p-10"
      >
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <h2 className="mt-5 text-2xl font-bold text-sq-navy">
          Enquiry Sent Successfully
        </h2>
        <p className="mx-auto mt-2.5 max-w-md text-sm leading-relaxed text-sq-navy/75">
          {status.message}
        </p>
        <div className="mx-auto mt-5 max-w-md rounded-xl border border-sq-royal/15 bg-sq-mist p-3.5 text-xs text-sq-navy/75">
          Reminder: Submitting an enquiry does <strong>not</strong>{" "}
          automatically confirm an appointment. Our Chitwan team will contact
          you to confirm availability.
        </div>
        <button
          type="button"
          onClick={() => setStatus({ state: "idle" })}
          className="mt-7 inline-flex items-center gap-2 rounded-xl bg-sq-royal px-5 py-2.5 text-sm font-semibold text-sq-white transition-colors hover:bg-sq-cobalt"
        >
          <RotateCcw className="h-4 w-4" />
          Submit Another Enquiry
        </button>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={(e) => void handleSubmit(e)}
      noValidate
      className="rounded-3xl border border-sq-ice bg-sq-white p-6 shadow-sq-card sm:p-9"
    >
      <div className="mb-6 border-b border-sq-ice pb-5">
        <h2 className="text-2xl font-bold text-sq-navy">
          Consultation Enquiry Form
        </h2>
        <p className="mt-1.5 text-sm text-sq-navy/70">
          Share your details and preferred consultation time. Fields marked with{" "}
          <span className="font-bold text-sq-crimson">*</span> are required.
        </p>
      </div>

      {/* Honeypot Field (hidden from humans, catches spam bots) */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="sq-website">Website</label>
        <input
          id="sq-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(e) => updateField("website", e.target.value)}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        {/* Full Name */}
        <div className="sm:col-span-2">
          <label
            htmlFor="sq-full-name"
            className="text-sm font-semibold text-sq-navy"
          >
            Full Name <span className="text-sq-crimson">*</span>
          </label>
          <input
            id="sq-full-name"
            name="fullName"
            type="text"
            autoComplete="name"
            placeholder="e.g. Aarav Shrestha"
            value={values.fullName}
            onChange={(e) => updateField("fullName", e.target.value)}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? "err-fullName" : undefined}
            className={inputClass("fullName")}
          />
          {errors.fullName && (
            <p
              id="err-fullName"
              role="alert"
              className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-sq-crimson"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              {errors.fullName}
            </p>
          )}
        </div>

        {/* Email Address */}
        <div>
          <label
            htmlFor="sq-email"
            className="text-sm font-semibold text-sq-navy"
          >
            Email Address <span className="text-sq-crimson">*</span>
          </label>
          <input
            id="sq-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={values.email}
            onChange={(e) => updateField("email", e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "err-email" : undefined}
            className={inputClass("email")}
          />
          {errors.email && (
            <p
              id="err-email"
              role="alert"
              className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-sq-crimson"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              {errors.email}
            </p>
          )}
        </div>

        {/* Contact Number */}
        <div>
          <label
            htmlFor="sq-phone"
            className="text-sm font-semibold text-sq-navy"
          >
            Contact Number <span className="text-sq-crimson">*</span>
          </label>
          <input
            id="sq-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="e.g. 98XXXXXXXX"
            value={values.phone}
            onChange={(e) => updateField("phone", e.target.value)}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "err-phone" : undefined}
            className={inputClass("phone")}
          />
          {errors.phone && (
            <p
              id="err-phone"
              role="alert"
              className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-sq-crimson"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              {errors.phone}
            </p>
          )}
        </div>

        {/* Preferred Study Destination */}
        <div>
          <label
            htmlFor="sq-destination"
            className="text-sm font-semibold text-sq-navy"
          >
            Preferred Study Destination{" "}
            <span className="text-sq-crimson">*</span>
          </label>
          <select
            id="sq-destination"
            name="destination"
            value={values.destination}
            onChange={(e) => updateField("destination", e.target.value)}
            aria-invalid={Boolean(errors.destination)}
            aria-describedby={errors.destination ? "err-destination" : undefined}
            className={inputClass("destination")}
          >
            <option value="">Select a destination...</option>
            {ENQUIRY_DESTINATIONS.map((dest) => (
              <option key={dest} value={dest}>
                {dest}
              </option>
            ))}
          </select>
          {errors.destination && (
            <p
              id="err-destination"
              role="alert"
              className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-sq-crimson"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              {errors.destination}
            </p>
          )}
        </div>

        {/* Preferred Appointment Date & Time */}
        <div>
          <label
            htmlFor="sq-datetime"
            className="text-sm font-semibold text-sq-navy"
          >
            Preferred Date &amp; Time <span className="text-sq-crimson">*</span>
          </label>
          <input
            id="sq-datetime"
            name="preferredDateTime"
            type="datetime-local"
            value={values.preferredDateTime}
            onChange={(e) => updateField("preferredDateTime", e.target.value)}
            aria-invalid={Boolean(errors.preferredDateTime)}
            aria-describedby={
              errors.preferredDateTime ? "err-preferredDateTime" : undefined
            }
            className={inputClass("preferredDateTime")}
          />
          {errors.preferredDateTime && (
            <p
              id="err-preferredDateTime"
              role="alert"
              className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-sq-crimson"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              {errors.preferredDateTime}
            </p>
          )}
        </div>

        {/* Optional Message */}
        <div className="sm:col-span-2">
          <div className="flex items-center justify-between">
            <label
              htmlFor="sq-message"
              className="text-sm font-semibold text-sq-navy"
            >
              Message <span className="font-normal text-sq-navy/50">(Optional)</span>
            </label>
            <span className="text-xs text-sq-navy/45">
              {values.message.length} / 1000
            </span>
          </div>
          <textarea
            id="sq-message"
            name="message"
            rows={4}
            maxLength={1000}
            placeholder="Share your study goals, preferred city, or questions..."
            value={values.message}
            onChange={(e) => updateField("message", e.target.value)}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "err-message" : undefined}
            className={inputClass("message")}
          />
          {errors.message && (
            <p
              id="err-message"
              role="alert"
              className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-sq-crimson"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              {errors.message}
            </p>
          )}
        </div>
      </div>

      {/* Explicit Error Banner */}
      <AnimatePresence initial={false}>
        {status.state === "error" && (
          <motion.div
            role="alert"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22 }}
            className="mt-5 flex items-start gap-2.5 rounded-xl border border-sq-crimson/30 bg-sq-crimson/5 px-4 py-3 text-sm text-sq-crimson"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{status.message}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Non-auto-confirmation Notice */}
      <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-sq-royal/15 bg-sq-mist p-3.5 text-xs leading-relaxed text-sq-navy/75">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-sq-royal" />
        <span>
          <strong>Please note:</strong> Submitting this enquiry sends your
          request to Study Quest staff and does{" "}
          <strong>not automatically confirm</strong> an appointment. Our team
          will follow up directly to confirm availability.
        </span>
      </div>

      <div className="mt-6">
        <button
          type="submit"
          disabled={status.state === "submitting"}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-sq-royal px-6 py-3.5 text-sm font-semibold text-sq-white shadow-sm transition-colors hover:bg-sq-cobalt disabled:cursor-not-allowed disabled:opacity-65 sm:w-auto"
        >
          {status.state === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Sending Enquiry...
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              Submit Consultation Enquiry
            </>
          )}
        </button>
      </div>
    </form>
  );
}
