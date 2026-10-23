import assert from "node:assert/strict";
import test from "node:test";
import { randomUUID } from "node:crypto";
import { contactConfigurationIssues, createContactHandler, type ContactEnvironment } from "../functions/api/contact";
import { buildWhatsappUrl, contactEmail, contactMailto, contactRequestSchema, createContactSchema } from "../src/lib/contactSchema";
import { contactFailureReason, matchesSubmittedContactDraft } from "../src/lib/contactSubmission";

const validValues = {
  name: "  Asha Patel  ", phone: "+91 98765 43210", email: "asha@example.com", projectType: "General construction" as const,
  estimatedArea: "2,000 sq. ft.", budget: "To be discussed", location: "Ahmedabad", message: "We would like to discuss our building plans.", website: "",
};
const configured: ContactEnvironment = { RESEND_API_KEY: "test-key-not-a-real-secret", CONTACT_FROM_EMAIL: "Bhagwandas & Sons <hello@example.com>" };
const neverFetch: typeof fetch = async () => { assert.fail("This test must not make an external request."); };

function request(payload: unknown = { ...validValues, submissionId: randomUUID() }, headers: Record<string, string> = {}) {
  return new Request("https://construction.pages.dev/api/contact", {
    method: "POST", headers: { Origin: "https://construction.pages.dev", "Content-Type": "application/json", "CF-Connecting-IP": "192.0.2.1", ...headers },
    body: JSON.stringify(payload),
  });
}

test("shared validation trims text and rejects header controls, invalid emails and unknown destinations", () => {
  const parsed = contactRequestSchema.parse({ ...validValues, submissionId: randomUUID() });
  assert.equal(parsed.name, "Asha Patel");
  for (const invalid of [{ name: "Asha\r\nBcc: victim@example.com" }, { email: "not-an-email" }, { phone: "" }, { phone: "123456" }, { phone: "+1234567890123456" }, { phone: "call-me" }, { phone: "1234567\r\nBcc: victim@example.com" }, { to: "attacker@example.com" }, { projectType: "Injected subject" }, { message: "too short" }, { estimatedArea: "x".repeat(121) }, { budget: "x".repeat(121) }]) {
    assert.equal(contactRequestSchema.safeParse({ ...validValues, submissionId: randomUUID(), ...invalid }).success, false);
  }
});

test("phone-led enquiries allow an empty email and report bilingual validation errors", () => {
  assert.equal(contactRequestSchema.safeParse({ ...validValues, email: "", submissionId: randomUUID() }).success, true);
  for (const phone of ["+1 (202) 555-0100", "020 123 4567", "9876543210"]) {
    assert.equal(contactRequestSchema.safeParse({ ...validValues, phone, submissionId: randomUUID() }).success, true);
  }
  const result = createContactSchema("hi").safeParse({ ...validValues, phone: "wrong", email: "wrong" });
  assert.equal(result.success, false);
  if (!result.success) {
    assert.match(result.error.flatten().fieldErrors.phone?.[0] ?? "", /फ़ोन/);
    assert.match(result.error.flatten().fieldErrors.email?.[0] ?? "", /ईमेल/);
  }
});

test("unconfigured integration returns503 and never pretends an enquiry was sent", async () => {
  const response = await createContactHandler({ fetcher: neverFetch })({ request: request(), env: {} });
  assert.equal(response.status, 503);
  assert.deepEqual(await response.json(), { ok: false, code: "CONTACT_UNAVAILABLE" });
  assert.equal(response.headers.get("Cache-Control"), "no-store");
});

test("malformed provider configuration cannot be used as an email header", async () => {
  const response = await createContactHandler({ fetcher: neverFetch })({ request: request(), env: { ...configured, CONTACT_FROM_EMAIL: "hello@example.com\r\nBcc: attacker@example.com" } });
  assert.equal(response.status, 503);
});

test("setup diagnostics identify invalid fields without returning any secret values", () => {
  assert.deepEqual(contactConfigurationIssues({}), ["RESEND_API_KEY", "CONTACT_FROM_EMAIL"]);
  assert.deepEqual(contactConfigurationIssues(configured), []);
  assert.deepEqual(contactConfigurationIssues({ ...configured, RESEND_API_KEY: "private\r\nvalue", CONTACT_TO_EMAIL: "invalid" }), ["RESEND_API_KEY", "CONTACT_TO_EMAIL"]);
});

test("foreign-origin submissions and unsupported methods are rejected before sending", async () => {
  const handler = createContactHandler({ fetcher: neverFetch });
  assert.equal((await handler({ request: request(undefined, { Origin: "https://unrelated.example" }), env: configured })).status, 403);
  const response = await handler({ request: new Request("https://construction.pages.dev/api/contact"), env: configured });
  assert.equal(response.status, 405);
  assert.equal(response.headers.get("Allow"), "POST");
});

test("non-JSON and malformed JSON cannot reach the provider", async () => {
  const handler = createContactHandler({ fetcher: neverFetch });
  assert.equal((await handler({ request: request(undefined, { "Content-Type": "text/plain" }), env: configured })).status, 415);
  const malformed = new Request("https://construction.pages.dev/api/contact", { method: "POST", headers: { Origin: "https://construction.pages.dev", "Content-Type": "application/json" }, body: "{" });
  const response = await handler({ request: malformed, env: configured });
  assert.equal(response.status, 400);
  assert.equal((await response.json()).code, "INVALID_JSON");
});

test("body limit checks both declared length and actual streamed bytes", async () => {
  const handler = createContactHandler({ fetcher: neverFetch });
  assert.equal((await handler({ request: request(undefined, { "Content-Length": "13000" }), env: configured })).status, 413);
  const response = await handler({ request: request({ ...validValues, message: "x".repeat(13000), submissionId: randomUUID() }, { "Content-Length": "1" }), env: configured });
  assert.equal(response.status, 413);
});

test("field validation returns useful errors without calling the provider", async () => {
  const response = await createContactHandler({ fetcher: neverFetch })({ request: request({ ...validValues, email: "wrong", submissionId: randomUUID() }), env: configured });
  assert.equal(response.status, 400);
  const result = await response.json();
  assert.equal(result.code, "VALIDATION_ERROR");
  assert.ok(result.fieldErrors.email.length > 0);
});

test("filled honeypot is rejected without a success response or provider call", async () => {
  const response = await createContactHandler({ fetcher: neverFetch })({ request: request({ ...validValues, website: "https://spam.example", submissionId: randomUUID() }), env: configured });
  assert.equal(response.status, 400);
  assert.deepEqual(await response.json(), { ok: false, code: "INVALID_SUBMISSION" });
});

test("successful provider acceptance uses configured sender, fixed recipient, validated reply-to and idempotency", async () => {
  const submissionId = randomUUID();
  const mockFetch: typeof fetch = async (input, options) => {
    assert.equal(input, "https://api.resend.com/emails");
    const headers = new Headers(options?.headers);
    assert.equal(headers.get("Authorization"), "Bearer test-key-not-a-real-secret");
    assert.equal(headers.get("Idempotency-Key"), `contact/${submissionId}`);
    const email = JSON.parse(String(options?.body));
    assert.equal(email.from, configured.CONTACT_FROM_EMAIL);
    assert.deepEqual(email.to, [contactEmail]);
    assert.equal(email.reply_to, "asha@example.com");
    assert.equal(email.subject, "Website enquiry: General construction");
    assert.match(email.text, /Name: Asha Patel/);
    assert.match(email.text, /Phone: \+91 98765 43210/);
    assert.match(email.text, /Estimated area: 2,000 sq\. ft\./);
    assert.match(email.text, /Estimated budget: To be discussed/);
    assert.equal(email.html, undefined);
    return Response.json({ id: "mock-email-id" });
  };
  const response = await createContactHandler({ fetcher: mockFetch })({ request: request({ ...validValues, submissionId }), env: configured });
  assert.equal(response.status, 202);
  assert.deepEqual(await response.json(), { ok: true });
});

test("an enquiry without email omits the provider reply-to header", async () => {
  const handler = createContactHandler({ fetcher: async (_input, options) => {
    const email = JSON.parse(String(options?.body));
    assert.equal(Object.hasOwn(email, "reply_to"), false);
    assert.match(email.text, /Phone: \+91 98765 43210/);
    return Response.json({ id: "mock-email-id" });
  } });
  assert.equal((await handler({ request: request({ ...validValues, email: "", submissionId: randomUUID() }), env: configured })).status, 202);
});

test("only server configuration can change the recipient", async () => {
  const handler = createContactHandler({ fetcher: async (_input, options) => {
    assert.deepEqual(JSON.parse(String(options?.body)).to, ["office@example.com"]);
    return Response.json({ id: "mock-email-id" });
  } });
  const response = await handler({ request: request(), env: { ...configured, CONTACT_TO_EMAIL: "office@example.com" } });
  assert.equal(response.status, 202);
});

test("explicit provider rejection reports unavailable delivery", async () => {
  const response = await createContactHandler({ fetcher: async () => Response.json({ message: "private-provider-detail" }, { status: 422 }) })({ request: request(), env: configured });
  assert.equal(response.status, 502);
  const result = await response.json();
  assert.deepEqual(result, { ok: false, code: "DELIVERY_UNAVAILABLE" });
  assert.equal(contactFailureReason(response.status, result.code), "unavailable");
});

test("uncertain provider outcomes never claim success or definite failure", async () => {
  const mocks: Array<typeof fetch> = [
    async () => Response.json({ message: "missing id" }),
    async () => new Response("invalid JSON", { status: 200 }),
    async () => Response.json({ message: "private-provider-detail" }, { status: 500 }),
    async () => Response.json({ message: "private-provider-detail" }, { status: 408 }),
    async () => Response.json({ message: "private-provider-detail" }, { status: 409 }),
    async () => { throw new Error("private-network-detail"); },
  ];
  for (const fetcher of mocks) {
    const response = await createContactHandler({ fetcher })({ request: request(), env: configured });
    assert.equal(response.status, 502);
    const result = await response.json();
    assert.deepEqual(result, { ok: false, code: "DELIVERY_UNCONFIRMED" });
    assert.equal(contactFailureReason(response.status, result.code), "unconfirmed");
  }
});

test("contact failure messaging distinguishes pre-send failures from missing acknowledgements", () => {
  assert.equal(contactFailureReason(503, "CONTACT_UNAVAILABLE"), "unavailable");
  assert.equal(contactFailureReason(429, "RATE_LIMITED"), "limited");
  assert.equal(contactFailureReason(404, undefined), "unavailable");
  assert.equal(contactFailureReason(500, undefined), "unconfirmed");
  assert.equal(contactFailureReason(200, undefined), "unconfirmed");
});

test("an uncertain send can be retried with the same provider idempotency reference", async () => {
  const submissionId = randomUUID();
  const references: string[] = [];
  const handler = createContactHandler({ fetcher: async (_input, options) => {
    references.push(new Headers(options?.headers).get("Idempotency-Key") ?? "");
    if (references.length === 1) throw new Error("Acknowledgement connection lost after acceptance");
    return Response.json({ id: "original-provider-acceptance" });
  } });
  const payload = { ...validValues, submissionId };
  const uncertain = await handler({ request: request(payload), env: configured });
  assert.deepEqual(await uncertain.json(), { ok: false, code: "DELIVERY_UNCONFIRMED" });
  const retry = await handler({ request: request(payload), env: configured });
  assert.equal(retry.status, 202);
  assert.deepEqual(await retry.json(), { ok: true });
  assert.deepEqual(references, [`contact/${submissionId}`, `contact/${submissionId}`]);
});

test("delayed success clears only the submitted draft and preserves newer edits", async () => {
  const submitted = createContactSchema().parse(validValues);
  let draft = { ...validValues };
  let acknowledge!: () => void;
  const acknowledgement = new Promise<void>((resolve) => { acknowledge = resolve; });
  const canClear = acknowledgement.then(() => matchesSubmittedContactDraft(draft, submitted));
  draft = { ...draft, message: "Please include the new garden extension in this enquiry." };
  acknowledge();
  assert.equal(await canClear, false);
  assert.equal(matchesSubmittedContactDraft(validValues, submitted), true, "schema trimming must not keep an unchanged draft");
  assert.equal(matchesSubmittedContactDraft({ ...validValues, message: "" }, submitted), false, "newly invalid edits must survive");
  assert.equal(matchesSubmittedContactDraft({ ...validValues, projectType: "Interior finishing" }, submitted), false, "a newly selected service must survive");
});

test("rate guard limits each IP and resets after its window", async () => {
  let time = 1000;
  let sends = 0;
  const handler = createContactHandler({ now: () => time, fetcher: async () => { sends += 1; return Response.json({ id: "mock-email-id" }); } });
  for (let index = 0; index < 5; index += 1) assert.equal((await handler({ request: request(), env: configured })).status, 202);
  const limited = await handler({ request: request(), env: configured });
  assert.equal(limited.status, 429);
  assert.equal(limited.headers.get("Retry-After"), "600");
  assert.equal(sends, 5);
  time += 600001;
  assert.equal((await handler({ request: request(), env: configured })).status, 202);
});

test("email draft fallback is addressed to the business and preserves the enquiry", () => {
  const href = contactMailto({ ...validValues, projectType: "General construction" });
  assert.equal(href.startsWith(`mailto:${contactEmail}?`), true);
  const params = new URLSearchParams(href.split("?")[1]);
  assert.equal(params.get("subject"), "Project enquiry: General construction");
  assert.match(params.get("body") ?? "", /We would like to discuss our building plans\./);
  assert.match(params.get("body") ?? "", /Phone: \+91 98765 43210/);
  assert.match(params.get("body") ?? "", /Estimated area: 2,000 sq\. ft\./);
});

test("WhatsApp links are absent without a valid business number and encode the selected enquiry", () => {
  for (const number of [null, undefined, "", "123", "not-a-number", "https://attacker.example", "0000000000", "+1234567890123456"]) {
    assert.equal(buildWhatsappUrl(number, validValues), null);
  }
  const href = buildWhatsappUrl("+91 (98765) 43210", { ...validValues, projectType: "Interior finishing", message: "Kitchen & living room? 60% ready.\nPlease call." });
  assert.ok(href);
  const url = new URL(href);
  assert.equal(url.origin, "https://wa.me");
  assert.equal(url.pathname, "/919876543210");
  const message = url.searchParams.get("text") ?? "";
  assert.match(message, /Project type: Interior finishing/);
  assert.match(message, /Estimated budget: To be discussed/);
  assert.match(message, /Kitchen & living room\? 60% ready\.\nPlease call\./);
  assert.match(new URL(buildWhatsappUrl("919876543210", { projectType: "Interior finishing" }, "hi")!).searchParams.get("text") ?? "", /इंटीरियर/);
});
