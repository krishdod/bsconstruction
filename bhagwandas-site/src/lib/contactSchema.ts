import { z } from "zod";

export const contactEmail = "krishdodiya0212@gmail.com";
export const projectTypes = ["General construction", "Interior finishing", "Construction management", "Other"] as const;

const singleLine = z.string().trim().regex(/^[^\u0000-\u001f\u007f]*$/, "Use a single line without control characters.");

export const contactSchema = z.object({
  name: singleLine.min(2, "Please enter your name.").max(100, "Keep your name under 100 characters."),
  email: z.string().trim().email("Enter a valid email address.").max(254, "Keep your email under 254 characters."),
  projectType: z.enum(projectTypes, { message: "Choose a project type." }),
  location: singleLine.max(150, "Keep the location under 150 characters."),
  message: z.string().trim()
    .min(10, "Please share at least 10 characters about your project.")
    .max(1200, "Keep your message under 1,200 characters.")
    .regex(/^[^\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]*$/, "Remove control characters from your message."),
  website: z.string().max(200).optional(),
});

export const contactRequestSchema = contactSchema.extend({
  submissionId: z.string().uuid("Invalid submission reference."),
}).strict();

export type ContactValues = z.infer<typeof contactSchema>;

export function contactMailto(values: ContactValues) {
  const body = [
    "Hello Bhagwandas & Sons,", "", values.message, "",
    `Name: ${values.name}`, `Email: ${values.email}`, `Project type: ${values.projectType}`,
    ...(values.location ? [`Project location: ${values.location}`] : []),
  ].join("\n");
  return `mailto:${contactEmail}?subject=${encodeURIComponent(`Project enquiry: ${values.projectType}`)}&body=${encodeURIComponent(body)}`;
}
