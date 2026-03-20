export type ServiceCategory = "guiding" | "courses";

export interface ServiceCard {
  slug: string;
  title: string;
  category: ServiceCategory;
  duration: string;
  level: string;
  location: string;
  season: string;
  outcome: string;
  badges: string[];
}

export interface CredentialItem {
  label: string;
  value: string;
}

export interface ContactMethod {
  type: "email" | "phone" | "whatsapp";
  label: string;
  href: string;
  availabilityNote?: string;
}

export interface SiteContent {
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    trustStrip: string[];
  };
  services: ServiceCard[];
  credentials: CredentialItem[];
  biography: string[];
  safetyPrinciples: string[];
  contactMethods: ContactMethod[];
  responseExpectation: string;
}
