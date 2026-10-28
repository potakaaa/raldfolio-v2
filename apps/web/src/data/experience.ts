export type ExperienceEntry = {
  role: string
  organization: string
  period: string
  description: string
  highlights: readonly string[]
}

export const experience: readonly ExperienceEntry[] = [
  {
    role: "Full Stack AI Specialist",
    organization: "Tech Quarters",
    period: "08/2026 — Current",
    description:
      "Building AI-enabled full-stack product experiences, mobile applications, and automation workflows.",
    highlights: [
      "Build AI-enabled full-stack product experiences",
      "Ship mobile applications",
      "Design automation workflows",
    ],
  },
  {
    role: "Full Stack Typescript Engineer",
    organization: "PipBack",
    period: "08/2026 — Current",
    description:
      "Engineering the PipBack platform across customer-facing product surfaces and internal operations.",
    highlights: [
      "Engineer the PipBack platform end to end",
      "Work across customer-facing product surfaces",
      "Support internal operations tooling",
    ],
  },
  {
    role: "Mobile Developer & Social Media Manager",
    organization: "Coach Marc LLC",
    period: "06/2026 — Current",
    description:
      "Led SLICE mobile development, affiliate backend operations, partner tooling, and sales experiences across secure account flows, referrals, localization, accessibility, and customer trust.",
    highlights: [
      "Led SLICE mobile development",
      "Built affiliate backend operations and partner tooling",
      "Delivered secure account flows, referrals, localization and accessibility",
    ],
  },
  {
    role: "Full Stack Developer, Intern",
    organization: "Veent Apps Inc.",
    period: "06/2026 — 07/2026",
    description:
      "Built mobile ordering and rewards workflows, CRM lead-pipeline tools, and an event-collection platform with sanitization, deduplication, enrichment, dashboards, and deployment tooling.",
    highlights: [
      "Built mobile ordering and rewards workflows",
      "Created CRM lead-pipeline tools",
      "Shipped an event-collection platform with sanitization, deduplication, enrichment and dashboards",
    ],
  },
  {
    role: "Full Stack Developer",
    organization: "Apparara Digital",
    period: "05/2025 — 04/2026",
    description:
      "Developed JogaLiga's cross-platform frontend and backend services for match discovery, team management, PIX payments, offline caching, bookings, attendance, wallets, invoices, and real-time updates.",
    highlights: [
      "Built JogaLiga's cross-platform frontend and backend services",
      "Delivered match discovery, team management, bookings and attendance",
      "Implemented PIX payments, wallets, invoices, offline caching and real-time updates",
    ],
  },
  {
    role: "Junior Frontend Developer",
    organization: "Victoria's Fundacion",
    period: "06/2025 — 07/2025",
    description:
      "Implemented frontend components that improved usability, consistency, accessibility, and cross-device experience.",
    highlights: [
      "Implemented frontend components for the foundation's web experience",
      "Improved usability, consistency and accessibility",
      "Made layouts work across devices",
    ],
  },
  {
    role: "Junior Web Developer",
    organization: "Bamboost",
    period: "02/2025 — 06/2025",
    description:
      "Developed responsive Bamboost PH pages and integrated Laravel APIs for dynamic content and reliable interactions.",
    highlights: [
      "Developed responsive Bamboost PH pages",
      "Integrated Laravel APIs for dynamic content",
      "Focused on reliable interactions",
    ],
  },
] as const
