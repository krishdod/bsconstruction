import { z } from "zod";
import { contactEmail, contactRequestSchema } from "../../src/lib/contactSchema";

export interface ContactEnvironment {
  RESEND_API_KEY?: string;
  CONTACT_FROM_EMAIL?: string;
  CONTACT_TO_EMAIL?: string;
}

interface ContactContext {
  request: Request;
  env: ContactEnvironment;
}

interface HandlerOptions {
  fetcher?: typeof fetch;
  now?: () => number;
}

const maximumBodyBytes = 12 * 1024;
const rateWindowMs = 10 * 60 * 1000;
const emailAddress = z.string().email();

class BodyTooLarge extends Error {}

function json(status: number, payload: object, extraHeaders: Record<string, string> = {}) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff", ...extraHeaders },
  });
}

async function readJson(request: Request): Promise<unknown> {
  const declaredSize = Number(request.headers.get("content-length"));
  if (declaredSize > maximumBodyBytes) throw new BodyTooLarge();
  if (!request.body) throw new SyntaxError("Missing body");
  const reader = request.body.getReader();
  const decoder = new TextDecoder("utf-8", { fatal: true });
  let bytes = 0;
  let text = "";
  try {
    while (true) {
      const chunk = await reader.read();
      if (chunk.done) break;
      bytes += chunk.value.byteLength;
      if (bytes > maximumBodyBytes) {
        await reader.cancel();
        throw new BodyTooLarge();
      }
      text += decoder.decode(chunk.value, { stream: true });
    }
    text += decoder.decode();
    return JSON.parse(text);
  } finally {
    reader.releaseLock();
  }
}

function senderIsValid(sender: string) {
  if (sender.length > 320 || /[\r\n\u0000]/.test(sender)) return false;
  const address = sender.match(/^[^<>]+<([^<>]+)>$/)?.[1] ?? sender;
  return emailAddress.safeParse(address).success;
}

// Return field names only, so setup diagnostics never print credentials or enquiries.
export function contactConfigurationIssues(env: ContactEnvironment): string[] {
  const issues: string[] = [];
  const key = env.RESEND_API_KEY?.trim();
  const sender = env.CONTACT_FROM_EMAIL?.trim();
  if (!key || /[\r\n\u0000]/.test(key)) issues.push("RESEND_API_KEY");
  if (!sender || !senderIsValid(sender)) issues.push("CONTACT_FROM_EMAIL");
  if (!emailAddress.safeParse(env.CONTACT_TO_EMAIL?.trim() || contactEmail).success) issues.push("CONTACT_TO_EMAIL");
  return issues;
}

export function createContactHandler({ fetcher = fetch, now = Date.now }: HandlerOptions = {}) {
  // A bounded, per-isolate guard supplements the honeypot. It is not a distributed quota.
  const rates = new Map<string, { count: number; resetAt: number }>();
  let total = { count: 0, resetAt: 0 };

  const rateLimit = (request: Request) => {
    const time = now();
    for (const [key, entry] of rates) if (entry.resetAt <= time) rates.delete(key);
    if (total.resetAt <= time) total = { count: 0, resetAt: time + rateWindowMs };
    const ip = request.headers.get("CF-Connecting-IP") ?? "unknown";
    let entry = rates.get(ip);
    if (!entry) {
      if (rates.size >= 512) return Math.ceil(rateWindowMs / 1000);
      entry = { count: 0, resetAt: time + rateWindowMs };
      rates.set(ip, entry);
    }
    if (entry.count >= 5 || total.count >= 100) return Math.max(1, Math.ceil((Math.max(entry.resetAt, total.resetAt) - time) / 1000));
    entry.count += 1;
    total.count += 1;
    return 0;
  };

  return async ({ request, env }: ContactContext): Promise<Response> => {
    if (request.method !== "POST") return json(405, { ok: false, code: "METHOD_NOT_ALLOWED" }, { Allow: "POST" });
    if (request.headers.get("Origin") !== new URL(request.url).origin) return json(403, { ok: false, code: "ORIGIN_NOT_ALLOWED" });
    if (request.headers.get("Content-Type")?.split(";")[0].trim().toLowerCase() !== "application/json") {
      return json(415, { ok: false, code: "JSON_REQUIRED" });
    }

    let payload: unknown;
    try {
      payload = await readJson(request);
    } catch (error) {
      return json(error instanceof BodyTooLarge ? 413 : 400, { ok: false, code: error instanceof BodyTooLarge ? "BODY_TOO_LARGE" : "INVALID_JSON" });
    }
    const parsed = contactRequestSchema.safeParse(payload);
    if (!parsed.success) return json(400, { ok: false, code: "VALIDATION_ERROR", fieldErrors: parsed.error.flatten().fieldErrors });
    if (parsed.data.website) return json(400, { ok: false, code: "INVALID_SUBMISSION" });

    const apiKey = env.RESEND_API_KEY?.trim();
    const sender = env.CONTACT_FROM_EMAIL?.trim();
    const recipient = env.CONTACT_TO_EMAIL?.trim() || contactEmail;
    if (contactConfigurationIssues(env).length) {
      return json(503, { ok: false, code: "CONTACT_UNAVAILABLE" });
    }
    const retryAfter = rateLimit(request);
    if (retryAfter) return json(429, { ok: false, code: "RATE_LIMITED" }, { "Retry-After": String(retryAfter) });

    const { name, phone, email, projectType, estimatedArea, budget, location, message, submissionId } = parsed.data;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);
    try {
      const upstream = await fetcher("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json", "Idempotency-Key": `contact/${submissionId}` },
        redirect: "error",
        signal: controller.signal,
        body: JSON.stringify({
          from: sender,
          to: [recipient],
          ...(email ? { reply_to: email } : {}),
          subject: `Website enquiry: ${projectType}`,
          text: [
            "New website enquiry", "", `Name: ${name}`, `Phone: ${phone}`,
            ...(email ? [`Email: ${email}`] : []), `Project type: ${projectType}`,
            ...(estimatedArea ? [`Estimated area: ${estimatedArea}`] : []),
            ...(budget ? [`Estimated budget: ${budget}`] : []),
            ...(location ? [`Location: ${location}`] : []), "", message,
          ].join("\n"),
        }),
      });
      if (!upstream.ok) {
        // A client rejection confirms failure; timeouts, conflicts and server errors may follow acceptance.
        const rejected = upstream.status >= 400 && upstream.status < 500 && upstream.status !== 408 && upstream.status !== 409;
        return json(502, { ok: false, code: rejected ? "DELIVERY_UNAVAILABLE" : "DELIVERY_UNCONFIRMED" });
      }
      const result: unknown = await upstream.json();
      if (!result || typeof result !== "object" || !("id" in result) || typeof result.id !== "string" || !result.id) {
        return json(502, { ok: false, code: "DELIVERY_UNCONFIRMED" });
      }
      return json(202, { ok: true });
    } catch {
      return json(502, { ok: false, code: "DELIVERY_UNCONFIRMED" });
    } finally {
      clearTimeout(timeout);
    }
  };
}

export const onRequest = createContactHandler();
