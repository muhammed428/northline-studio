import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { enquiryStore } from "@/lib/store";
import {
  ADMIN_COOKIE,
  isAdminCookie,
} from "@/lib/auth";
import { isEnquiryStatus } from "@/lib/types";

async function isAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  return isAdminCookie(cookieStore.get(ADMIN_COOKIE)?.value);
}

export async function GET(request: Request) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorised." }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const status = searchParams.get("status");
  const search = searchParams.get("q") ?? "";

  if (status && !isEnquiryStatus(status)) {
    return NextResponse.json({ error: "Unknown status filter." }, { status: 400 });
  }

  const enquiries = enquiryStore.list({
    status: status && isEnquiryStatus(status) ? status : undefined,
    search,
  });

  return NextResponse.json(
    { enquiries },
    { headers: { "Cache-Control": "no-store" } },
  );
}
