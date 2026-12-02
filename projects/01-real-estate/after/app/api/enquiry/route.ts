import { NextResponse } from "next/server";
import { getListingById } from "@/lib/listings";
import { validateEnquiry } from "@/lib/validation";

/*
 * POST /api/enquiry — demo enquiry endpoint.
 * Validates the enquiry on the server with the same rules as the browser form.
 * This portfolio site has no email service or database, so valid enquiries are
 * acknowledged but NOT stored or sent anywhere. Personal data is never logged.
 */

const MAX_BODY_BYTES = 10_000;

export async function POST(request: Request) {
  if (!request.headers.get("content-type")?.includes("application/json")) {
    return NextResponse.json({ ok: false, error: "Please send the enquiry as JSON." }, { status: 415 });
  }

  const body = await request.text();
  if (body.length > MAX_BODY_BYTES) {
    return NextResponse.json({ ok: false, error: "The enquiry is too large." }, { status: 413 });
  }

  let payload: unknown;
  try {
    payload = JSON.parse(body);
  } catch {
    return NextResponse.json({ ok: false, error: "The enquiry could not be read." }, { status: 400 });
  }
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return NextResponse.json({ ok: false, error: "The enquiry could not be read." }, { status: 400 });
  }

  const fields = payload as Record<string, unknown>;

  // Spam trap: a hidden field that people never see or fill in, but simple bots do.
  if (typeof fields.company === "string" && fields.company.trim() !== "") {
    return NextResponse.json({ ok: true, reference: "KK-ENQ-000000", demo: true });
  }

  const result = validateEnquiry(fields);
  if (!result.ok) {
    return NextResponse.json({ ok: false, errors: result.errors }, { status: 422 });
  }
  if (result.data.listingId && !getListingById(result.data.listingId)) {
    return NextResponse.json({ ok: false, error: "That property could not be found." }, { status: 422 });
  }

  const reference = `KK-ENQ-${crypto.randomUUID().slice(0, 6).toUpperCase()}`;
  return NextResponse.json({ ok: true, reference, demo: true });
}
