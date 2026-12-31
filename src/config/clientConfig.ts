export type ServiceIconName = "home" | "wrench" | "search";

export interface ServiceOption {
  id: string;
  label: string;
  description: string;
  icon: ServiceIconName;
  baseMin: number;
  baseMax: number;
}

export interface SizeOption {
  id: string;
  label: string;
  sqftRange: string;
  description: string;
  multiplier: number;
}

export interface UrgencyOption {
  id: string;
  label: string;
  description: string;
  multiplier: number;
  badge?: string;
}

export interface ClientConfig {
  companyName: string;
  primaryColor: string;
  phone: string;
  city: string;
  heroTitle: string;
  heroSubtitle: string;
  trustBadge: string;
  trustHighlights: string[];
  ctaStartLabel: string;
  ctaBookLabel: string;
  serviceOptions: ServiceOption[];
  sizeOptions: SizeOption[];
  urgencyOptions: UrgencyOption[];
}

/**
 * Single-file business configuration.
 * Update the fields below to customize this quote calculator for a new client in under 2 minutes.
 */
export const clientConfig: ClientConfig = {
  companyName: "Apex Roofing Solutions",
  primaryColor: "#1D4ED8",
  phone: "(512) 555-0194",
  city: "Austin, TX",
  heroTitle: "Get Your Instant Roof Estimate in 30 Seconds",
  heroSubtitle:
    "Answer 3 quick questions about your home to see a realistic price range from local, licensed professionals.",
  trustBadge: "Licensed & Insured · 4.9★ Local Rating",
  trustHighlights: [
    "No obligation",
    "Transparent local pricing",
    "Free on-site inspection",
  ],
  ctaStartLabel: "Start Estimate",
  ctaBookLabel: "Schedule Free Inspection",
  serviceOptions: [
    {
      id: "full-replacement",
      label: "Full Replacement",
      description: "Complete tear-off and new architectural shingle roof",
      icon: "home",
      baseMin: 7400,
      baseMax: 9700,
    },
    {
      id: "repair",
      label: "Roof Repair",
      description: "Fix leaks, missing shingles, flashing, or storm damage",
      icon: "wrench",
      baseMin: 550,
      baseMax: 1450,
    },
    {
      id: "inspection",
      label: "Roof Inspection",
      description: "Full diagnostic check with photo report & repair plan",
      icon: "search",
      baseMin: 150,
      baseMax: 350,
    },
  ],
  sizeOptions: [
    {
      id: "small",
      label: "Small",
      sqftRange: "< 1,500 sq ft",
      description: "Bungalow, townhouse, or compact single-story home",
      multiplier: 0.85,
    },
    {
      id: "medium",
      label: "Medium",
      sqftRange: "1,500 – 2,500 sq ft",
      description: "Standard 3–4 bedroom family home",
      multiplier: 1.15,
    },
    {
      id: "large",
      label: "Large",
      sqftRange: "2,500+ sq ft",
      description: "Large two-story, ranch, or multi-level property",
      multiplier: 1.55,
    },
  ],
  urgencyOptions: [
    {
      id: "asap",
      label: "ASAP / Emergency",
      description: "Active leak, storm damage, or urgent issue",
      multiplier: 1.1,
      badge: "Priority",
    },
    {
      id: "within-30-days",
      label: "Within 30 Days",
      description: "Ready to compare quotes and book soon",
      multiplier: 1.0,
    },
    {
      id: "planning",
      label: "Just Planning",
      description: "Researching costs for a future project",
      multiplier: 1.0,
    },
  ],
};
