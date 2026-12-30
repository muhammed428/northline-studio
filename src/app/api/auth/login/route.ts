import { NextResponse } from "next/server";
import {
  ADMIN_COOKIE,
  ADMIN_COOKIE_MAX_AGE,
  ADMIN_PASSCODE,
  ADMIN_SESSION_VALUE,
} from "@/lib/auth";

function timingSafeEqual(a: string, b: string): boolean {
  // Compare character codes over the longer length so timing does not leak length.
  const length = Math.max(a.length, b.length);
  let diff = a.length ^ b.length;
  for (let index = 0; index < length; index += 1) {
    diff |= (a.charCodeAt(index) || 0) ^ (b.charCodeAt(index) || 0);
  }
  return diff === 0;
}

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const passcode =
    payload && typeof payload === "object" && "passcode" in payload
      ? String((payload as { passcode?: unknown }).passcode ?? "")
      : "";

  if (!passcode) {
    return NextResponse.json({ error: "Enter the admin passcode." }, { status: 400 });
  }

  if (!timingSafeEqual(passcode, ADMIN_PASSCODE)) {
    return NextResponse.json(
      { error: "That passcode is not right. Check the demo hint below." },
      { status: 401 },
    );
  }

  const forwardedProto = request.headers.get("x-forwarded-proto");
  const isHttps = forwardedProto === "https" || new URL(request.url).protocol === "https:";

  const response = NextResponse.json({ ok: true, admin: { name: "Studio Admin" } });
  response.cookies.set({
    name: ADMIN_COOKIE,
    value: ADMIN_SESSION_VALUE,
    httpOnly: true,
    sameSite: "lax",
    secure: isHttps,
    path: "/",
    maxAge: ADMIN_COOKIE_MAX_AGE,
  });
  return response;
}
