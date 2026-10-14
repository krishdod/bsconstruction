import type { ProjectType } from "@/lib/contactSchema";

export const INQUIRY_REQUEST = "experience:inquiry-request";
export const CLOSE_OVERLAYS = "experience:close-overlays";
export function requestInquiry(service?: ProjectType) {
  window.dispatchEvent(new CustomEvent(INQUIRY_REQUEST, { detail: { service } }));
}
