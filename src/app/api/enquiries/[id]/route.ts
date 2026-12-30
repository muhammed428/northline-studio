import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { ADMIN_COOKIE, isAdminCookie } from "@/lib/auth";
import { enquiryStore } from "@/lib/store";
import { isEnquiryStatus } from "@/lib/types";

interface RouteContext {
  params: Promise<{ id: string }>;
}

async function isAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  return isAdminCookie(cookieStore.get(ADMIN_COOKIE)?.value);
}

export async function PATCH(request: Request, context: RouteContext) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorised." }, { status: 401 });
  }

  const { id } = await context.params;

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  if (!payload || typeof payload !== "object") {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const body = payload as Record<string, unknown>;
  const patch: { status?: Parameters<typeof enquiryStore.update>[1]["status"]; notes?: string } = {};

  if (body.status !== undefined) {
    if (!isEnquiryStatus(body.status)) {
      return NextResponse.json({ error: "Unknown enquiry status." }, { status: 422 });
    }
    patch.status = body.status;
  }

  if (body.notes !== undefined) {
    if (typeof body.notes !== "string") {
      return NextResponse.json({ error: "Notes must be text." }, { status: 422 });
    }
    if (body.notes.length > 4000) {
      return NextResponse.json(
        { error: "Notes must be 4,000 characters or fewer." },
        { status: 422 },
      );
    }
    patch.notes = body.notes;
  }

  if (patch.status === undefined && patch.notes === undefined) {
    return NextResponse.json(
      { error: "Provide a status or notes value to update." },
      { status: 400 },
    );
  }

  const enquiry = enquiryStore.update(id, patch);
  if (!enquiry) {
    return NextResponse.json({ error: "Enquiry not found." }, { status: 404 });
  }

  return NextResponse.json({ enquiry });
}

export async function DELETE(_request: Request, context: RouteContext) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorised." }, { status: 401 });
  }

  const { id } = await context.params;
  const removed = enquiryStore.remove(id);
  if (!removed) {
    return NextResponse.json({ error: "Enquiry not found." }, { status: 404 });
  }

  return NextResponse.json({ ok: true });
}
