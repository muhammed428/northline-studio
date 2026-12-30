import {
  BUDGET_OPTIONS,
  SERVICE_OPTIONS,
  isValidEmail,
  type EnquiryInput,
} from "@/lib/types";

export type ContactErrors = Partial<Record<keyof EnquiryInput, string>>;

export interface ContactValidationResult {
  data?: EnquiryInput;
  errors?: ContactErrors;
}

function asTrimmedString(value: unknown, max = 500): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

/**
 * Server-side source of truth for contact form validation. Mirrors the
 * inline rules used in the contact form so crafted requests cannot bypass it.
 */
export function validateContactPayload(payload: unknown): ContactValidationResult {
  const errors: ContactErrors = {};
  const body =
    payload && typeof payload === "object" ? (payload as Record<string, unknown>) : {};

  const name = asTrimmedString(body.name, 120);
  const email = asTrimmedString(body.email, 254).toLowerCase();
  const company = asTrimmedString(body.company, 140);
  const phone = asTrimmedString(body.phone, 40);
  const service = asTrimmedString(body.service, 80);
  const budget = asTrimmedString(body.budget, 80);
  const message = typeof body.message === "string" ? body.message.trim().slice(0, 5000) : "";

  if (name.length < 2) {
    errors.name = "Please tell us your name (at least 2 characters).";
  } else if (name.length > 100) {
    errors.name = "Name must be 100 characters or fewer.";
  }

  if (!email) {
    errors.email = "A work email is required so we can reply.";
  } else if (!isValidEmail(email)) {
    errors.email = "Enter a valid email address, like you@company.com.";
  }

  if (phone) {
    const digits = phone.replace(/\D/g, "");
    if (!/^[+\d\s().-]+$/.test(phone) || digits.length < 7 || digits.length > 15) {
      errors.phone = "Enter a valid phone number (7–15 digits) or leave it blank.";
    }
  }

  if (service && !(SERVICE_OPTIONS as readonly string[]).includes(service)) {
    errors.service = "Choose a service from the list.";
  }

  if (budget && !(BUDGET_OPTIONS as readonly string[]).includes(budget)) {
    errors.budget = "Choose a budget range from the list.";
  }

  if (message.length < 20) {
    errors.message = "Tell us a little more about the project (at least 20 characters).";
  } else if (message.length > 3000) {
    errors.message = "Please keep your brief under 3,000 characters.";
  }

  if (Object.keys(errors).length > 0) {
    return { errors };
  }

  return {
    data: {
      name,
      email,
      company,
      phone,
      service,
      budget,
      message,
    },
  };
}
