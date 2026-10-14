import { z } from "zod";
import { brandFor, siteConfig } from "../config/site.config";

export const contactEmail = siteConfig.contact.email;
export const projectTypes = ["General construction", "Interior finishing", "Construction management", "Other"] as const;
export type ProjectType = typeof projectTypes[number];
type ContactLanguage = "en" | "hi";

export function createContactSchema(language: ContactLanguage = "en") {
  const hi = language === "hi";
  const singleLine = z.string().trim().regex(/^[^\u0000-\u001f\u007f]*$/, hi ? "कृपया एक पंक्ति में लिखें और विशेष नियंत्रण अक्षर हटाएँ।" : "Use a single line without control characters.");
  return z.object({
    name: singleLine.min(2, hi ? "कृपया अपना नाम लिखें।" : "Please enter your name.").max(100, hi ? "नाम 100 अक्षरों से छोटा रखें।" : "Keep your name under 100 characters."),
    phone: singleLine.min(1, hi ? "कृपया अपना फ़ोन नंबर लिखें।" : "Please enter your phone number.").max(32, hi ? "कृपया एक मान्य फ़ोन नंबर लिखें।" : "Enter a valid phone number.")
      .refine((value) => /^[+()\d .-]+$/.test(value) && value.replace(/\D/g, "").length >= 7 && value.replace(/\D/g, "").length <= 15,
        hi ? "देश कोड सहित 7 से 15 अंकों का फ़ोन नंबर लिखें।" : "Enter a phone number with 7–15 digits, including your country code."),
    email: z.string().trim().max(254, hi ? "ईमेल 254 अक्षरों से छोटा रखें।" : "Keep your email under 254 characters.")
      .refine((value) => value === "" || z.string().email().safeParse(value).success, hi ? "कृपया एक मान्य ईमेल पता लिखें या खाली छोड़ें।" : "Enter a valid email address or leave it empty."),
    projectType: z.enum(projectTypes, { message: hi ? "कृपया परियोजना का प्रकार चुनें।" : "Choose a project type." }),
    estimatedArea: singleLine.max(120, hi ? "क्षेत्रफल 120 अक्षरों से छोटा रखें।" : "Keep the area under 120 characters."),
    budget: singleLine.max(120, hi ? "बजट 120 अक्षरों से छोटा रखें।" : "Keep the budget under 120 characters."),
    location: singleLine.max(150, hi ? "स्थान 150 अक्षरों से छोटा रखें।" : "Keep the location under 150 characters."),
    message: z.string().trim()
      .min(10, hi ? "अपनी परियोजना के बारे में कम से कम 10 अक्षर लिखें।" : "Please share at least 10 characters about your project.")
      .max(1200, hi ? "संदेश 1,200 अक्षरों से छोटा रखें।" : "Keep your message under 1,200 characters.")
      .regex(/^[^\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]*$/, hi ? "संदेश से विशेष नियंत्रण अक्षर हटाएँ।" : "Remove control characters from your message."),
    website: z.string().max(200).optional(),
  });
}

export const contactSchema = createContactSchema();
export const contactRequestSchema = contactSchema.extend({ submissionId: z.string().uuid("Invalid submission reference.") }).strict();
export type ContactValues = z.infer<typeof contactSchema>;

const projectTypeHindi: Record<ProjectType, string> = {
  "General construction": "सामान्य निर्माण",
  "Interior finishing": "इंटीरियर फिनिशिंग",
  "Construction management": "निर्माण प्रबंधन",
  Other: "अन्य",
};

export function projectTypeLabel(type: ProjectType, language: ContactLanguage = "en") {
  return language === "hi" ? projectTypeHindi[type] : type;
}

function enquiryText(values: Partial<ContactValues>, language: ContactLanguage = "en") {
  const hi = language === "hi";
  const brand = brandFor(language);
  return [
    hi ? `नमस्ते ${brand.name}, मुझे अपनी परियोजना के बारे में बात करनी है।` : `Hello ${brand.name}, I would like to discuss a project.`, "",
    ...(values.projectType ? [`${hi ? "परियोजना का प्रकार" : "Project type"}: ${projectTypeLabel(values.projectType, language)}`] : []),
    ...(values.name?.trim() ? [`${hi ? "नाम" : "Name"}: ${values.name.trim()}`] : []),
    ...(values.phone?.trim() ? [`${hi ? "फ़ोन" : "Phone"}: ${values.phone.trim()}`] : []),
    ...(values.email?.trim() ? [`${hi ? "ईमेल" : "Email"}: ${values.email.trim()}`] : []),
    ...(values.estimatedArea?.trim() ? [`${hi ? "अनुमानित क्षेत्रफल" : "Estimated area"}: ${values.estimatedArea.trim()}`] : []),
    ...(values.budget?.trim() ? [`${hi ? "अनुमानित बजट" : "Estimated budget"}: ${values.budget.trim()}`] : []),
    ...(values.location?.trim() ? [`${hi ? "स्थान" : "Location"}: ${values.location.trim()}`] : []),
    ...(values.message?.trim() ? ["", values.message.trim()] : []),
  ].join("\n");
}

export function contactMailto(values: ContactValues, language: ContactLanguage = "en") {
  const subject = language === "hi" ? `परियोजना पूछताछ: ${projectTypeLabel(values.projectType, language)}` : `Project enquiry: ${values.projectType}`;
  return `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(enquiryText(values, language))}`;
}

export function buildWhatsappUrl(number: string | null | undefined, values: Partial<ContactValues>, language: ContactLanguage = "en") {
  if (!number || !/^[+()\d .-]+$/.test(number)) return null;
  const digits = number.replace(/\D/g, "");
  if (!/^[1-9]\d{6,14}$/.test(digits)) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(enquiryText(values, language))}`;
}
