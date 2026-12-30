import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { ADMIN_COOKIE, isAdminCookie } from "@/lib/auth";

export async function GET() {
  const cookieStore = await cookies();
  const authenticated = isAdminCookie(cookieStore.get(ADMIN_COOKIE)?.value);

  if (!authenticated) {
    return NextResponse.json(
      { authenticated: false },
      { status: 401, headers: { "Cache-Control": "no-store" } },
    );
  }

  return NextResponse.json(
    {
      authenticated: true,
      admin: { name: "Studio Admin", role: "Enquiry desk" },
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}
