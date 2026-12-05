export type Project = {
  id: string
  title: string
  description: string
  stack: readonly string[]
  image: string
  alt: string
  liveUrl?: string
  githubUrl?: string
  rotate: number
  top: string
  left: string
}

export const projects: readonly Project[] = [
  {
    id: "slice",
    title: "SLICE",
    description:
      "A mobile debt resolution app that helps people work down what they owe, one bite at a time.",
    stack: ["React Native", "TypeScript", "Node.js"],
    image: "/media/slice-mockup.webp",
    alt: "SLICE debt resolution app shown on two phones",
    rotate: -6,
    top: "0%",
    left: "4%",
  },
  {
    id: "veent-crm",
    title: "Veent CRM",
    description:
      "A sales outreach CRM that replaced a shared spreadsheet with a real pipeline.",
    stack: ["SvelteKit", "PostgreSQL", "Drizzle", "Tailwind CSS"],
    image: "/media/veent-crm-mockup.webp",
    alt: "Veent CRM pipeline displayed on a laptop",
    liveUrl: "https://veent-crm.vercel.app",
    rotate: 4,
    top: "6%",
    left: "26%",
  },
  {
    id: "platebook",
    title: "Platebook",
    description:
      "A social recipe platform built around discovery, sharing, and practical cooking support.",
    stack: ["Next.js", "Django", "PostgreSQL", "AWS"],
    image: "/media/platebook-mockup.webp",
    alt: "Platebook social recipe platform shown on a laptop",
    liveUrl: "https://platebook.vercel.app/",
    githubUrl: "https://github.com/potakaaa/platebook",
    rotate: -3,
    top: "2%",
    left: "48%",
  },
  {
    id: "jogaliga",
    title: "Jogaliga",
    description:
      "One mobile product for organizing the many moving parts behind a football match.",
    stack: ["Flutter", "Riverpod", "FastAPI", "PostgreSQL"],
    image: "/media/jogaliga-mockup.webp",
    alt: "Jogaliga player dashboard displayed on a phone",
    liveUrl:
      "https://play.google.com/store/apps/details?id=com.jogaliga.jogaliga_frontend",
    rotate: 7,
    top: "10%",
    left: "68%",
  },
  {
    id: "shortcut-showdown",
    title: "Shortcut Showdown",
    description:
      "A real-time battle game that turns keyboard fluency into competitive play.",
    stack: ["Next.js", "FastAPI", "Realtime", "Vercel"],
    image: "/media/shortcut-showdown.webp",
    alt: "Shortcut Showdown game lobby displayed on a laptop",
    liveUrl: "https://shortcut-showdown-shosho.vercel.app/",
    githubUrl: "https://github.com/pwedesi/shortcut-showdown",
    rotate: -8,
    top: "22%",
    left: "14%",
  },
  {
    id: "bamboost",
    title: "Bamboost",
    description:
      "A commerce platform designed to make sustainable bamboo products easier to discover and buy.",
    stack: ["Next.js", "Laravel", "Docker", "AWS"],
    image: "/media/bamboost-mockup.webp",
    alt: "Bamboost bamboo marketplace displayed on two phones",
    liveUrl: "https://bamboost.ph/",
    rotate: 5,
    top: "20%",
    left: "40%",
  },
  {
    id: "peptmate-app",
    title: "Peptmate App",
    description:
      "A calm, private iOS companion for tracking peptide routines, reconstitution maths, schedules, logs, and long-term insights.",
    stack: ["SwiftUI", "Supabase", "RevenueCat", "Swift"],
    image: "/media/peptmate-app.webp",
    alt: "Peptmate iOS app home and schedule screens in a landscape mockup",
    rotate: -4,
    top: "38%",
    left: "3%",
  },
  {
    id: "peptmate-website",
    title: "Peptmate Website",
    description:
      "An education-first marketing site that introduces Peptmate's tracking tools, calculators, and library in a calm, approachable way.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    image: "/media/peptmate-website.webp",
    alt: "Peptmate marketing website homepage",
    liveUrl: "https://peptmate.com",
    rotate: 3,
    top: "44%",
    left: "32%",
  },
  {
    id: "peptmate-hq",
    title: "Peptmate HQ",
    description:
      "An internal operations console for managing the app across users, analytics, automation, feedback, revenue, and outreach.",
    stack: ["Next.js", "TypeScript", "Supabase", "Prisma"],
    image: "/media/peptmate-hq.webp",
    alt: "Peptmate HQ internal operations dashboard mockup",
    rotate: -2,
    top: "38%",
    left: "62%",
  },
  {
    id: "epau-glow",
    title: "Epau Glow",
    description:
      "An Australian skincare store built to sell a single serum with confidence.",
    stack: ["TanStack Start", "Supabase", "Stripe", "Resend", "Klaviyo"],
    image: "/media/epau-glow-mockup.webp",
    alt: "Epau Glow skincare storefront displayed on a laptop",
    liveUrl: "https://epauglow.com",
    rotate: -5,
    top: "58%",
    left: "4%",
  },
  {
    id: "alp-connect-dashboard",
    title: "ALP Connect Dashboard",
    description:
      "Kitchen dashboards that keep a remote site's meal service on track.",
    stack: ["Next.js", "Supabase", "TypeScript", "Claude API"],
    image: "/media/alp-connect-dashboard-mockup.webp",
    alt: "ALP Connect kitchen dashboard displayed on a laptop",
    rotate: 4,
    top: "64%",
    left: "26%",
  },
  {
    id: "alp-connect-mobile",
    title: "ALP Connect Mobile",
    description:
      "A worker app for booking meals and walking up to the counter with a pass.",
    stack: ["React Native", "Expo", "Supabase", "TypeScript"],
    image: "/media/alp-connect-mobile-mockup.webp",
    alt: "ALP Connect meal booking app displayed on two phones",
    rotate: -3,
    top: "60%",
    left: "48%",
  },
  {
    id: "crewser",
    title: "Crewser",
    description:
      "A crew app that turns a long shoot day into a clear, trackable schedule.",
    stack: ["Flutter", "Next.js", "TypeScript", "Chakra UI"],
    image: "/media/crewser-mockup.webp",
    alt: "Crewser crew app displayed on two phones",
    liveUrl: "https://crewser.app",
    rotate: 6,
    top: "66%",
    left: "68%",
  },
  {
    id: "claude-wrapped",
    title: "Claude Wrapped",
    description:
      "Your year in Claude Code as story cards you can post, built from local session logs that never leave your computer.",
    stack: ["Node.js", "JavaScript", "WebGL", "Vercel"],
    image: "/media/claude-wrapped-mockup.webp",
    alt: "Claude Wrapped site on a laptop and a story card on a phone",
    liveUrl: "https://claudewrapped.rald.site",
    githubUrl: "https://github.com/potakaaa/claude-wrapped",
    rotate: -4,
    top: "80%",
    left: "36%",
  },
] as const
