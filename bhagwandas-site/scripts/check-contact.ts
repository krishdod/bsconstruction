import { contactConfigurationIssues } from "../functions/api/contact";

const issues = contactConfigurationIssues({
  RESEND_API_KEY: process.env.RESEND_API_KEY,
  CONTACT_FROM_EMAIL: process.env.CONTACT_FROM_EMAIL,
  CONTACT_TO_EMAIL: process.env.CONTACT_TO_EMAIL,
});

if (issues.length) {
  console.log("Email delivery is not configured. Missing or invalid settings:");
  for (const name of issues) console.log(`- ${name}`);
  console.log("See docs/INTEGRATIONS.md. Add runtime secrets in Cloudflare; use ignored .dev.vars only for local testing.");
  process.exitCode = 1;
} else {
  console.log("Email configuration syntax is valid. No credentials were displayed and no email was sent.");
  console.log("Confirm the sender domain is verified in Resend, redeploy, then submit one enquiry and check the receiving inbox.");
}
