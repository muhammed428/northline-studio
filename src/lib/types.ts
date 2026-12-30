export const ENQUIRY_STATUSES = ["New", "Contacted", "Qualified", "Closed"] as const;
export type EnquiryStatus = (typeof ENQUIRY_STATUSES)[number];

export const SERVICE_OPTIONS = [
  "Web Design",
  "Web Development",
  "E-commerce",
  "Brand Identity",
  "SEO & Performance",
  "Product Strategy",
  "Not sure yet",
] as const;

export const BUDGET_OPTIONS = [
  "Under ₹1L",
  "₹1L – ₹3L",
  "₹3L – ₹8L",
  "₹8L+",
  "Not sure yet",
] as const;

export interface Enquiry {
  id: string;
  reference: string;
  name: string;
  email: string;
  company: string;
  phone: string;
  service: string;
  budget: string;
  message: string;
  status: EnquiryStatus;
  notes: string;
  createdAt: string;
  updatedAt: string;
}

export interface EnquiryInput {
  name: string;
  email: string;
  company?: string;
  phone?: string;
  service?: string;
  budget?: string;
  message: string;
}

export function isEnquiryStatus(value: unknown): value is EnquiryStatus {
  return typeof value === "string" && (ENQUIRY_STATUSES as readonly string[]).includes(value);
}

export function isValidEmail(value: string): boolean {
  // Pragmatic email check: one @, no spaces, a dot in the domain.
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value) && value.length <= 254;
}
