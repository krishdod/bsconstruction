export type SiteLanguage = "en" | "hi";
export type SiteMode = "demo" | "client";

type BrandCopy = { name: string; suffix: string };
type SiteConfig = {
  mode: SiteMode;
  brand: {
    name: string;
    suffix: string;
    shortCode: string;
    establishedYear: number;
    logoPath: string;
    localized: Record<SiteLanguage, BrandCopy>;
  };
  contact: {
    email: string;
    phone: string | null;
    whatsappNumber: string | null;
    address: string | null;
    googleMapsUrl: string | null;
    businessHours: string | null;
    registration: string | null;
    brochurePdfUrl: string;
    brochureIsSample: boolean;
  };
  demoContact: Record<SiteLanguage, { address: string; businessHours: string }>;
  credits: {
    showDeveloperCredit: boolean;
    developerName: string;
    developerUrl: string;
  };
  content: Record<SiteLanguage, { story: string; about: string; heroDescription: string }>;
};

// The handover starts here. Enter verified details before switching to client mode.
// Missing business details are deliberately unset; the UI can omit these slots.
export const siteConfig: SiteConfig = {
  mode: "demo",
  brand: {
    name: "Bhagwandas & Sons",
    suffix: "Construction",
    shortCode: "B+S",
    establishedYear: 1997,
    logoPath: "/brand-logo.webp",
    localized: {
      en: { name: "Bhagwandas & Sons", suffix: "Construction" },
      hi: { name: "भगवानदास एंड सन्स", suffix: "कंस्ट्रक्शन" },
    },
  },
  contact: {
    email: "krishdodiya0212@gmail.com",
    phone: null,
    // International country code + subscriber number, digits only, once supplied.
    whatsappNumber: null,
    address: null,
    googleMapsUrl: null,
    businessHours: null,
    registration: null,
    brochurePdfUrl: "/company-profile.pdf",
    brochureIsSample: true,
  },
  // Display examples only in demo mode; these are not the company's contact details.
  demoContact: {
    en: { address: "Ahmedabad, GJ (Sample)", businessHours: "Mon – Sat · 9:30 AM – 6:30 PM (Sample)" },
    hi: { address: "अहमदाबाद, गुजरात (नमूना)", businessHours: "सोम – शनि · सुबह 9:30 – शाम 6:30 (नमूना)" },
  },
  credits: {
    showDeveloperCredit: true,
    developerName: "Krish",
    developerUrl: "https://krish-portfolio-one.vercel.app/",
  },
  // Tokens are resolved from the same brand settings in both languages.
  content: {
    en: {
      story: "{brandName} began in {establishedYear} with interior finishing. Today, our work brings together general contracting and construction management, with the same care for craftsmanship and detail.",
      about: "At {fullName}, we believe a successful project depends on the relationship behind it. From the first conversation to the finishing details, our focus is on thoughtful work and clear communication.",
      heroDescription: "Construction management, general contracting and a commitment to doing things well.",
    },
    hi: {
      story: "{brandName} ने {establishedYear} में इंटीरियर फिनिशिंग से शुरुआत की। आज हम जनरल कॉन्ट्रैक्टिंग और निर्माण प्रबंधन में भी उसी कारीगरी और बारीकी के साथ काम करते हैं।",
      about: "{fullName} में हम मानते हैं कि सफल परियोजना अच्छे तालमेल से बनती है। पहली बातचीत से अंतिम विवरण तक हमारा ध्यान सोच-समझकर काम करने और स्पष्ट संवाद पर रहता है।",
      heroDescription: "निर्माण प्रबंधन, जनरल कॉन्ट्रैक्टिंग और हर काम को बेहतर ढंग से करने की प्रतिबद्धता।",
    },
  },
};

export function brandFor(language: SiteLanguage) {
  const copy = siteConfig.brand.localized[language];
  // English uses the canonical fields so changing the name does not require two edits.
  const name = language === "en" ? siteConfig.brand.name : copy.name;
  const suffix = language === "en" ? siteConfig.brand.suffix : copy.suffix;
  return { name, suffix, fullName: `${name} ${suffix}`, establishedYear: siteConfig.brand.establishedYear };
}

export default siteConfig;

export function copyFor(language: SiteLanguage) {
  const brand = brandFor(language);
  const tokens: Record<string, string> = { brandName: brand.name, fullName: brand.fullName, establishedYear: String(brand.establishedYear) };
  const resolve = (text: string) => text.replace(/\{(brandName|fullName|establishedYear)\}/g, (_, token: string) => tokens[token]);
  const content = siteConfig.content[language];
  return { story: resolve(content.story), about: resolve(content.about), heroDescription: resolve(content.heroDescription) };
}
