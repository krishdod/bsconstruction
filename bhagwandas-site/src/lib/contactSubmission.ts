import { contactSchema, type ContactValues } from "./contactSchema";

const contactFields = Object.keys(contactSchema.shape) as Array<keyof ContactValues>;

// Compare the values actually sent, including schema trimming, before clearing a draft.
export function matchesSubmittedContactDraft(draft: unknown, submitted: ContactValues) {
  const current = contactSchema.safeParse(draft);
  return current.success && contactFields.every((field) => current.data[field] === submitted[field]);
}

export function contactFailureReason(status: number, code: unknown): "unavailable" | "limited" | "unconfirmed" {
  if (status === 429) return "limited";
  if (code === "CONTACT_UNAVAILABLE" || code === "DELIVERY_UNAVAILABLE") return "unavailable";
  // An unexpected success response or server error cannot prove delivery failed.
  if (code === "DELIVERY_UNCONFIRMED" || status >= 500 || (status >= 200 && status < 300)) return "unconfirmed";
  return "unavailable";
}
