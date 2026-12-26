import faqJson from "@/data/faq.json";
import privacyJson from "@/data/privacy-policy.json";
import termsJson from "@/data/terms-of-service.json";

export type HeroTone = "orange" | "navy" | "green";
export type Hero = { tone: HeroTone; lines: string[] }; // **bold** is supported in lines

export type FaqItem = { q: string; a: string };
export type FaqCategory = { id: string; title: string; items: FaqItem[] };
export type FaqContent = {
  hero: Hero;
  searchPlaceholder: string;
  contact: { title: string; text: string; button: string };
  categories: FaqCategory[];
};

export type LegalBlock =
  | { type: "p"; text: string }
  | { type: "h"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] };
export type LegalContent = {
  hero: Hero;
  meta: string;
  intro: string;
  sections: { heading: string; blocks: LegalBlock[] }[];
};

// JSON is cast once here so the views stay fully typed
export const faq = faqJson as FaqContent;
export const privacyPolicy = privacyJson as LegalContent;
export const termsOfService = termsJson as LegalContent;
