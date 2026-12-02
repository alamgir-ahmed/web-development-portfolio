/*
 * Enquiry form validation, shared by the browser form and the /api/enquiry route,
 * so both always apply exactly the same rules. Pure functions (unit-tested).
 */

export const enquiryTopics = [
  { value: "viewing", label: "Arrange a viewing (in person or video call)" },
  { value: "price", label: "Price and buying costs" },
  { value: "ownership", label: "Rules for foreign buyers" },
  { value: "rental", label: "Rental terms" },
  { value: "other", label: "Something else" },
] as const;

export type EnquiryTopic = (typeof enquiryTopics)[number]["value"];

export type EnquiryInput = {
  name: string;
  email: string;
  phone: string;
  topic: EnquiryTopic;
  message: string;
  /** Listing reference, when the enquiry is about a specific property. */
  listingId?: string;
};

export type EnquiryField = "name" | "email" | "phone" | "topic" | "message";
export type ValidationResult =
  | { ok: true; data: EnquiryInput }
  | { ok: false; errors: Partial<Record<EnquiryField, string>> };

export const LIMITS = { name: 80, email: 120, phone: 25, message: 2000 } as const;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^\+?[\d\s()-]{6,25}$/;
const LISTING_ID = /^KK-[A-Z]{2}-\d{3}$/;

function text(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

export function validateEnquiry(raw: Record<string, unknown>): ValidationResult {
  const name = text(raw.name);
  const email = text(raw.email);
  const phone = text(raw.phone);
  const topic = text(raw.topic);
  const message = text(raw.message);
  const listingId = text(raw.listingId);
  const errors: Partial<Record<EnquiryField, string>> = {};

  if (name.length < 2) errors.name = "Please enter your name.";
  else if (name.length > LIMITS.name) errors.name = `Please keep your name under ${LIMITS.name} characters.`;

  if (!email) errors.email = "Please enter your email address.";
  else if (email.length > LIMITS.email || !EMAIL.test(email)) errors.email = "Please enter a valid email address, like name@example.com.";

  if (phone && !PHONE.test(phone)) errors.phone = "Phone numbers can contain digits, spaces, brackets, dashes and a leading +.";

  if (!enquiryTopics.some((t) => t.value === topic)) errors.topic = "Please choose what your enquiry is about.";

  if (message.length < 10) errors.message = "Please write a short message (at least 10 characters).";
  else if (message.length > LIMITS.message) errors.message = `Please keep your message under ${LIMITS.message} characters.`;

  if (Object.keys(errors).length > 0) return { ok: false, errors };
  return {
    ok: true,
    data: { name, email, phone, topic: topic as EnquiryTopic, message, listingId: LISTING_ID.test(listingId) ? listingId : undefined },
  };
}
