import { randomUUID } from "node:crypto";
import { createSeedEnquiries } from "@/data/seed";
import type { Enquiry, EnquiryInput, EnquiryStatus } from "@/lib/types";

/**
 * In-memory demo database.
 *
 * The store lives on globalThis so it survives Next.js hot reloads, but it is
 * still process memory only: restarting the server — or a serverless cold
 * start — resets every enquiry back to the seeded demo records in
 * src/data/seed.ts. Swap this module for a real database before production.
 */
interface StoreState {
  enquiries: Enquiry[];
  nextReference: number;
}

declare global {
  // eslint-disable-next-line no-var
  var __northlineStore: StoreState | undefined;
}

function freshState(): StoreState {
  const enquiries = createSeedEnquiries();
  const highest = enquiries.reduce((max, enquiry) => {
    const numeric = Number.parseInt(enquiry.reference.replace(/\D/g, ""), 10);
    return Number.isFinite(numeric) ? Math.max(max, numeric) : max;
  }, 1000);

  return { enquiries, nextReference: highest + 1 };
}

function state(): StoreState {
  if (!globalThis.__northlineStore) {
    globalThis.__northlineStore = freshState();
  }
  return globalThis.__northlineStore;
}

function sortByNewest(list: Enquiry[]): Enquiry[] {
  return [...list].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  );
}

export const enquiryStore = {
  list(options?: { status?: EnquiryStatus; search?: string }): Enquiry[] {
    let items = sortByNewest(state().enquiries);

    if (options?.status) {
      items = items.filter((enquiry) => enquiry.status === options.status);
    }

    if (options?.search) {
      const needle = options.search.trim().toLowerCase();
      if (needle) {
        items = items.filter((enquiry) =>
          [
            enquiry.reference,
            enquiry.name,
            enquiry.email,
            enquiry.company,
            enquiry.phone,
            enquiry.service,
            enquiry.budget,
            enquiry.message,
          ].some((field) => field.toLowerCase().includes(needle)),
        );
      }
    }

    return items;
  },

  get(id: string): Enquiry | undefined {
    return state().enquiries.find((enquiry) => enquiry.id === id);
  },

  create(input: EnquiryInput): Enquiry {
    const current = state();
    const now = new Date().toISOString();
    const reference = `NL-${current.nextReference}`;
    current.nextReference += 1;

    const enquiry: Enquiry = {
      id: randomUUID(),
      reference,
      name: input.name.trim(),
      email: input.email.trim().toLowerCase(),
      company: (input.company ?? "").trim(),
      phone: (input.phone ?? "").trim(),
      service: (input.service ?? "").trim(),
      budget: (input.budget ?? "").trim(),
      message: input.message.trim(),
      status: "New",
      notes: "",
      createdAt: now,
      updatedAt: now,
    };

    current.enquiries.unshift(enquiry);
    return enquiry;
  },

  update(
    id: string,
    patch: { status?: EnquiryStatus; notes?: string },
  ): Enquiry | undefined {
    const enquiry = this.get(id);
    if (!enquiry) return undefined;

    if (patch.status !== undefined) enquiry.status = patch.status;
    if (patch.notes !== undefined) enquiry.notes = patch.notes.trim().slice(0, 4000);
    enquiry.updatedAt = new Date().toISOString();
    return enquiry;
  },

  remove(id: string): boolean {
    const current = state();
    const index = current.enquiries.findIndex((enquiry) => enquiry.id === id);
    if (index === -1) return false;
    current.enquiries.splice(index, 1);
    return true;
  },
};
