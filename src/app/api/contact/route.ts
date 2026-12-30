import { NextResponse } from "next/server";
import { enquiryStore } from "@/lib/store";
import { validateContactPayload } from "@/lib/validation";

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request body. Expected JSON." },
      { status: 400 },
    );
  }

  const { data, errors } = validateContactPayload(payload);
  if (!data) {
    return NextResponse.json(
      { error: "Please check the highlighted fields and try again.", fields: errors },
      { status: 422 },
    );
  }

  const enquiry = enquiryStore.create(data);

  return NextResponse.json(
    {
      reference: enquiry.reference,
      message: "Enquiry received. We will be in touch within one business day.",
    },
    { status: 201 },
  );
}
