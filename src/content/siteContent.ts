import type { SiteContent } from "@/types/content";

export const siteContent: SiteContent = {
  hero: {
    eyebrow: "UIAMG / IFMGA CERTIFIED MOUNTAIN GUIDE",
    title: "SAMULI PEKKANEN",
    subtitle:
      "Premium mountain guiding and alpine skills courses built on precision, safety, and decades of high-mountain experience.",
    trustStrip: ["UIAMG Certified", "20+ Years Mountain Experience", "Alps & Nordic Regions"]
  },
  services: [
    {
      slug: "private-alpine-guiding",
      title: "Private Alpine Guiding",
      category: "guiding",
      duration: "1-3 Days",
      level: "Intermediate to Advanced",
      location: "Mont Blanc / Chamonix",
      season: "Jun-Sep",
      outcome: "Technical summit attempts with a personalized risk-managed plan.",
      badges: ["UIAMG-led", "Private", "Safety First"]
    },
    {
      slug: "intro-alpinism-course",
      title: "Intro to Alpinism Course",
      category: "courses",
      duration: "2 Days",
      level: "Beginner to Intermediate",
      location: "Alpine Training Terrain",
      season: "May-Oct",
      outcome: "Build confidence in movement, ropework, and mountain decision-making.",
      badges: ["Small Group", "Skills Focus", "Progressive"]
    },
    {
      slug: "glacier-travel-and-rescue",
      title: "Glacier Travel & Rescue",
      category: "courses",
      duration: "1 Day",
      level: "All Levels",
      location: "High Glacier Zones",
      season: "Jun-Sep",
      outcome: "Master rope-team travel and crevasse rescue fundamentals.",
      badges: ["Safety Core", "Hands-on", "Certified"]
    },
    {
      slug: "classic-ridge-guiding",
      title: "Classic Ridge Guiding",
      category: "guiding",
      duration: "1 Day",
      level: "Advanced",
      location: "Selected Alpine Ridges",
      season: "Jul-Sep",
      outcome: "Move faster and safer on exposed alpine terrain with expert leadership.",
      badges: ["High Commitment", "Precision", "UIAMG-led"]
    }
  ],
  credentials: [
    {
      label: "UIAMG / IFMGA Certification",
      value: "Internationally recognized highest standard for mountain guiding"
    },
    {
      label: "Terrain Expertise",
      value: "Mixed alpine climbing, glacier travel, steep snow, and technical ridges"
    },
    {
      label: "Client Profile",
      value: "Private clients, aspirational alpinists, and progression-focused teams"
    }
  ],
  biography: [
    "Samuli combines professional guiding standards with calm leadership in serious terrain.",
    "Each day in the mountains is designed around objective hazards, client goals, and clear decision points.",
    "The result is a premium experience where preparation, communication, and safety are non-negotiable."
  ],
  safetyPrinciples: [
    "Conservative terrain decisions based on real-time conditions",
    "Small group ratios and clear movement protocols",
    "Transparent go/no-go decisions before and during each objective"
  ],
  contactMethods: [
    {
      type: "email",
      label: "Email",
      href: "mailto:samuli@example.com",
      availabilityNote: "Best for detailed program requests"
    },
    {
      type: "phone",
      label: "Phone",
      href: "tel:+358401234567",
      availabilityNote: "Weekdays 09:00-17:00"
    },
    {
      type: "whatsapp",
      label: "WhatsApp",
      href: "https://wa.me/358401234567",
      availabilityNote: "Fastest for availability checks"
    }
  ],
  responseExpectation: "Replies within 24-48 hours. Include your dates, goals, group size, and prior experience."
};
