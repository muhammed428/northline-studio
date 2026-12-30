"use client";

import { useState, type ChangeEvent, type FocusEvent, type FormEvent } from "react";
import { AlertCircle, Check, CheckCircle2, ChevronDown, Loader2, RotateCcw, Send } from "lucide-react";
import { BUDGET_OPTIONS, SERVICE_OPTIONS, isValidEmail } from "@/lib/types";
import { SITE } from "@/data/site";

type FieldName = "name" | "email" | "company" | "phone" | "service" | "budget" | "message";
type FormValues = Record<FieldName, string>;
type FormErrors = Partial<Record<FieldName, string>>;

const INITIAL_VALUES: FormValues = {
  name: "",
  email: "",
  company: "",
  phone: "",
  service: "",
  budget: "",
  message: "",
};

const FIELD_ORDER: FieldName[] = ["name", "email", "company", "phone", "service", "budget", "message"];

const FIELD_IDS: Record<FieldName, string> = {
  name: "contact-name",
  email: "contact-email",
  company: "contact-company",
  phone: "contact-phone",
  service: "contact-service",
  budget: "contact-budget",
  message: "contact-message",
};

function validateField(field: FieldName, values: FormValues): string {
  const value = values[field].trim();

  switch (field) {
    case "name":
      if (value.length < 2) return "Please tell us your name (at least 2 characters).";
      if (value.length > 100) return "Name must be 100 characters or fewer.";
      return "";
    case "email":
      if (!value) return "A work email is required so we can reply.";
      if (!isValidEmail(value)) return "Enter a valid email address, like you@company.com.";
      return "";
    case "company":
      if (value.length > 140) return "Company name must be 140 characters or fewer.";
      return "";
    case "phone": {
      if (!value) return "";
      const digits = value.replace(/\D/g, "");
      if (!/^[+\d\s().-]+$/.test(value) || digits.length < 7 || digits.length > 15) {
        return "Enter a valid phone number (7–15 digits) or leave it blank.";
      }
      return "";
    }
    case "service":
      return value && !(SERVICE_OPTIONS as readonly string[]).includes(value)
        ? "Choose a service from the list."
        : "";
    case "budget":
      return value && !(BUDGET_OPTIONS as readonly string[]).includes(value)
        ? "Choose a budget range from the list."
        : "";
    case "message":
      if (value.length < 20) {
        return "Tell us a little more about the project (at least 20 characters).";
      }
      if (value.length > 3000) return "Please keep your brief under 3,000 characters.";
      return "";
    default:
      return "";
  }
}

function validateAll(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  for (const field of FIELD_ORDER) {
    const message = validateField(field, values);
    if (message) errors[field] = message;
  }
  return errors;
}

function focusField(field: FieldName) {
  window.requestAnimationFrame(() => {
    document.getElementById(FIELD_IDS[field])?.focus();
  });
}

interface SuccessState {
  reference: string;
  firstName: string;
}

export default function ContactForm() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [banner, setBanner] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<SuccessState | null>(null);

  function handleChange(
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) {
    const field = event.target.name as FieldName;
    const value = event.target.value;
    const nextValues = { ...values, [field]: value };
    setValues(nextValues);

    if (errors[field]) {
      const message = validateField(field, nextValues);
      setErrors((previous) => {
        const next = { ...previous };
        if (message) next[field] = message;
        else delete next[field];
        return next;
      });
    }
  }

  function handleBlur(event: FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    const field = event.target.name as FieldName;
    const message = validateField(field, values);
    setErrors((previous) => {
      const next = { ...previous };
      if (message) next[field] = message;
      else delete next[field];
      return next;
    });
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (loading) return;

    setBanner(null);
    const nextErrors = validateAll(values);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      const firstInvalid = FIELD_ORDER.find((field) => nextErrors[field]);
      if (firstInvalid) focusField(firstInvalid);
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const payload = (await response.json().catch(() => null)) as
        | { reference?: string; error?: string; fields?: Record<string, string> }
        | null;

      if (!response.ok) {
        if (payload?.fields) {
          const serverErrors = payload.fields as FormErrors;
          setErrors(serverErrors);
          const firstInvalid = FIELD_ORDER.find((field) => serverErrors[field]);
          if (firstInvalid) focusField(firstInvalid);
        }
        setBanner(
          payload?.error ??
            `We couldn't send your enquiry. Please try again or email ${SITE.email}.`,
        );
        return;
      }

      if (!payload?.reference) {
        setBanner(`Unexpected response from the server. Please email ${SITE.email}.`);
        return;
      }

      setResult({
        reference: payload.reference,
        firstName: values.name.trim().split(/\s+/)[0] || "there",
      });
      setValues(INITIAL_VALUES);
      setErrors({});
    } catch {
      setBanner(
        `We couldn't reach the server. Check your connection and try again — or email ${SITE.email}.`,
      );
    } finally {
      setLoading(false);
    }
  }

  function resetForm() {
    setResult(null);
    setBanner(null);
    setErrors({});
    setValues(INITIAL_VALUES);
    focusField("name");
  }

  if (result) {
    return (
      <div className="form-success" role="status" aria-live="polite" data-testid="contact-success">
        <span className="success-icon" aria-hidden="true">
          <Check size={38} strokeWidth={2.6} />
        </span>
        <h3>Brief received, {result.firstName}. Thank you!</h3>
        <p>
          Your enquiry is in our studio inbox. A senior member of the team will reply within one
          business day (IST) with first thoughts and next steps.
        </p>
        <div className="success-ref">
          <span>Your reference</span>
          <strong data-testid="enquiry-reference">{result.reference}</strong>
        </div>
        <ol className="success-steps" role="list">
          <li>
            <span aria-hidden="true">1</span> We read your brief and reply within one business day.
          </li>
          <li>
            <span aria-hidden="true">2</span> If it looks like a fit, we book a 30-minute discovery
            call.
          </li>
          <li>
            <span aria-hidden="true">3</span> You get a fixed-scope proposal with timeline and
            investment within 2–3 days.
          </li>
        </ol>
        <button type="button" className="btn-nl btn-nl-outline" onClick={resetForm}>
          <span className="magnetic-inner">
            <RotateCcw size={16} aria-hidden="true" /> Send another enquiry
          </span>
        </button>
      </div>
    );
  }

  const fieldError = (field: FieldName) =>
    errors[field] ? (
      <p className="field-error" id={`${FIELD_IDS[field]}-error`} role="alert">
        <AlertCircle size={13} aria-hidden="true" />
        {errors[field]}
      </p>
    ) : null;

  const describedBy = (field: FieldName, extra?: string) =>
    [errors[field] ? `${FIELD_IDS[field]}-error` : null, extra].filter(Boolean).join(" ") ||
    undefined;

  return (
    <form onSubmit={handleSubmit} noValidate aria-label="Project enquiry form" data-testid="contact-form">
      {banner && (
        <div className="form-banner" role="alert" data-testid="contact-error">
          <AlertCircle size={18} aria-hidden="true" />
          <span>{banner}</span>
        </div>
      )}

      <div className="row g-3 g-md-4">
        <div className="col-12 col-md-6">
          <label className="field-label" htmlFor={FIELD_IDS.name}>
            Full name <span className="field-required" aria-hidden="true">*</span>
          </label>
          <input
            id={FIELD_IDS.name}
            name="name"
            type="text"
            className={`field-input ${errors.name ? "is-invalid" : ""}`}
            placeholder="Ananya Iyer"
            autoComplete="name"
            value={values.name}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={errors.name ? "true" : undefined}
            aria-describedby={describedBy("name")}
            required
          />
          {fieldError("name")}
        </div>

        <div className="col-12 col-md-6">
          <label className="field-label" htmlFor={FIELD_IDS.email}>
            Work email <span className="field-required" aria-hidden="true">*</span>
          </label>
          <input
            id={FIELD_IDS.email}
            name="email"
            type="email"
            className={`field-input ${errors.email ? "is-invalid" : ""}`}
            placeholder="you@company.com"
            autoComplete="email"
            value={values.email}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={errors.email ? "true" : undefined}
            aria-describedby={describedBy("email")}
            required
          />
          {fieldError("email")}
        </div>

        <div className="col-12 col-md-6">
          <label className="field-label" htmlFor={FIELD_IDS.company}>
            Company <span className="field-optional">optional</span>
          </label>
          <input
            id={FIELD_IDS.company}
            name="company"
            type="text"
            className={`field-input ${errors.company ? "is-invalid" : ""}`}
            placeholder="Company or brand name"
            autoComplete="organization"
            value={values.company}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={errors.company ? "true" : undefined}
            aria-describedby={describedBy("company")}
          />
          {fieldError("company")}
        </div>

        <div className="col-12 col-md-6">
          <label className="field-label" htmlFor={FIELD_IDS.phone}>
            Phone <span className="field-optional">optional</span>
          </label>
          <input
            id={FIELD_IDS.phone}
            name="phone"
            type="tel"
            className={`field-input ${errors.phone ? "is-invalid" : ""}`}
            placeholder="+91 98470 00000"
            autoComplete="tel"
            value={values.phone}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={errors.phone ? "true" : undefined}
            aria-describedby={describedBy("phone")}
          />
          {fieldError("phone")}
        </div>

        <div className="col-12 col-md-6">
          <label className="field-label" htmlFor={FIELD_IDS.service}>
            Service <span className="field-optional">optional</span>
          </label>
          <div className="select-wrap">
            <select
              id={FIELD_IDS.service}
              name="service"
              className={`field-input ${errors.service ? "is-invalid" : ""}`}
              value={values.service}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={errors.service ? "true" : undefined}
              aria-describedby={describedBy("service")}
            >
              <option value="">What do you need help with?</option>
              {SERVICE_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            <ChevronDown size={18} aria-hidden="true" />
          </div>
          {fieldError("service")}
        </div>

        <div className="col-12 col-md-6">
          <label className="field-label" htmlFor={FIELD_IDS.budget}>
            Budget range <span className="field-optional">optional</span>
          </label>
          <div className="select-wrap">
            <select
              id={FIELD_IDS.budget}
              name="budget"
              className={`field-input ${errors.budget ? "is-invalid" : ""}`}
              value={values.budget}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={errors.budget ? "true" : undefined}
              aria-describedby={describedBy("budget")}
            >
              <option value="">Select a range (INR)</option>
              {BUDGET_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            <ChevronDown size={18} aria-hidden="true" />
          </div>
          {fieldError("budget")}
        </div>

        <div className="col-12">
          <label className="field-label" htmlFor={FIELD_IDS.message}>
            Tell us about the project <span className="field-required" aria-hidden="true">*</span>
          </label>
          <textarea
            id={FIELD_IDS.message}
            name="message"
            rows={5}
            className={`field-input ${errors.message ? "is-invalid" : ""}`}
            placeholder="What are you building, what's getting in the way, and when would you like to launch? A few lines is plenty."
            value={values.message}
            onChange={handleChange}
            onBlur={handleBlur}
            maxLength={3000}
            aria-invalid={errors.message ? "true" : undefined}
            aria-describedby={describedBy("message", "contact-message-hint")}
            required
          />
          {fieldError("message")}
          <p className="field-hint" id="contact-message-hint">
            Goals, must-haves, rough timeline and anything already decided — min. 20 characters.{" "}
            <span aria-live="polite">{values.message.length}/3000</span>
          </p>
        </div>
      </div>

      <div className="contact-submit-row">
        <p className="contact-privacy">
          No spam, no sales sequences. Your brief stays between our team and you.
        </p>
        <button
          type="submit"
          className="btn-nl btn-nl-lime btn-nl-lg"
          disabled={loading}
          aria-busy={loading}
          data-testid="contact-submit"
        >
          <span className="magnetic-inner">
            {loading ? (
              <>
                <Loader2 size={18} className="spin" aria-hidden="true" /> Sending brief…
              </>
            ) : (
              <>
                Send enquiry <Send size={17} aria-hidden="true" />
              </>
            )}
          </span>
        </button>
      </div>

      <p className="visually-hidden" role="status" aria-live="polite">
        {loading ? "Sending your enquiry." : ""}
      </p>
      <span className="visually-hidden" aria-hidden="true">
        <CheckCircle2 size={1} />
      </span>
    </form>
  );
}
