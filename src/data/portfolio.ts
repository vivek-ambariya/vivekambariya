export type StatItem = {
  value: string
  label: string
}

export type WorkizoStep = {
  num: string
  label: string
  sublabel: string
  caption: string
  sys: Array<"jwt" | "ws" | "ocr" | "pay">
  lanes: {
    customer: [string, boolean]
    captain: [string, boolean]
    admin: [string, boolean]
  }
}

export type ProjectItem = {
  num: string
  badge?: string
  stack: string
  title: string
  description: string
  subtext?: string
  demoUrl?: string
  repoUrl: string
}

export type SkillGroup = {
  title: string
  items: string
}

export const STATS: StatItem[] = [
  { value: "~400", label: "Commits across nine repositories" },
  { value: "9", label: "Projects built, five shipped end to end" },
  { value: "TOP", label: "Project, Startup Week 2026 — from 500+" },
]

export const WORKIZO_STEPS: WorkizoStep[] = [
  {
    num: "01",
    label: "Request",
    sublabel: "Booking opens",
    caption:
      "A customer picks a service and a booking record opens. It is broadcast to the eligible captain pool over Django Channels — nothing polls for it.",
    sys: ["ws"],
    lanes: {
      customer: ["Selects a service, opens the booking", true],
      captain: ["Waiting in the verified pool", false],
      admin: ["Sees the request land in the queue", false],
    },
  },
  {
    num: "02",
    label: "Match",
    sublabel: "First accept wins",
    caption:
      "The first captain to accept wins the request, and every portal's status flips in the same instant. Only captains whose Aadhaar or PAN passed the OCR check are in that pool.",
    sys: ["ws", "ocr"],
    lanes: {
      customer: ["Watching status, no refresh", false],
      captain: ["Accepts — first accept wins", true],
      admin: ["Assignment written to MySQL", false],
    },
  },
  {
    num: "03",
    label: "En route",
    sublabel: "Live status",
    caption:
      "Accepted, en route, arrived: each transition is pushed, not fetched. The role-based JWT decides which of the three portals is allowed to write it.",
    sys: ["ws", "jwt"],
    lanes: {
      customer: ["Tracks the captain live", true],
      captain: ["En route, status pushed", true],
      admin: ["Monitors the active job", false],
    },
  },
  {
    num: "04",
    label: "On site",
    sublabel: "QR arrival",
    caption:
      "Cash bookings confirm arrival by QR. Work starts, and the captain attaches spare-part line items as they are used.",
    sys: ["jwt", "pay"],
    lanes: {
      customer: ["Confirms arrival by QR", true],
      captain: ["Adds labour and parts", true],
      admin: ["Job in progress", false],
    },
  },
  {
    num: "05",
    label: "Invoice",
    sublabel: "Paid & emailed",
    caption:
      "Razorpay with server-side signature verification, or cash. Labour against spare-part line items (qty × unit price), auto-totalled and emailed.",
    sys: ["pay"],
    lanes: {
      customer: ["Pays, receives the invoice", true],
      captain: ["Job closed out", false],
      admin: ["Reconciles the payment", true],
    },
  },
]

export const WORKIZO_SYSTEMS = [
  { id: "jwt" as const, title: "JWT ROLE GATE", desc: "One token model, three permission sets" },
  { id: "ws" as const, title: "DJANGO CHANNELS", desc: "State pushed to every portal, not polled" },
  { id: "ocr" as const, title: "OPENCV + EASYOCR", desc: "Aadhaar / PAN read, regex-extracted, matched" },
  { id: "pay" as const, title: "RAZORPAY + INVOICE", desc: "Signature verified server-side, parts itemized" },
]

export const WORKIZO_DETAILS = [
  {
    label: "Identity check",
    text: "An OpenCV + EasyOCR pipeline reads uploaded Aadhaar and PAN cards, extracts fields via regex, and validates them against submitted details — replacing manual admin review.",
  },
  {
    label: "Invoicing",
    text: "Labour against spare-part line items (qty × unit price), auto-totalled and emailed.",
  },
  {
    label: "Recognition",
    text: "Selected among 500+ projects at Startup Week 2026; considered by LJ University for funding.",
  },
]

export const SELECTED_PROJECTS: ProjectItem[] = [
  {
    num: "01",
    badge: "137 commits",
    stack: "Flask · MySQL · Razorpay",
    title: "BOXY — Multi-Stop Parcel Delivery",
    description:
      "Built around one design decision: most delivery systems assume one booking equals one destination. BOXY doesn't. Several parcels and several stops attach to a single booking — each parcel its own record linked by foreign key, each stop markable as delivered independently. One pickup, one tracking ID, many destinations.",
    subtext: "Email OTP auth, partner onboarding, Razorpay and COD.",
    repoUrl: "https://github.com/vivek-ambariya/BOXY-parcel_delivery_website",
  },
  {
    num: "02",
    badge: "In progress",
    stack: "DRF · ChromaDB · React/Vite",
    title: "DevBrain AI — Codebase Intelligence",
    description:
      "Indexes a whole codebase into vector embeddings and answers questions about it in natural language. Pluggable inference: local Ollama (llama3.2, nomic-embed-text) or hosted API.",
    repoUrl: "https://github.com/vivek-ambariya/devbrain-Ai",
  },
  {
    num: "03",
    badge: "Live on Vercel",
    stack: "React · Node · Express · MySQL",
    title: "AI Cattle Monitoring Dashboard",
    description:
      "Milk production tracking with volume, quality and temperature; health-risk alerts, trend charts and CSV export.",
    demoUrl: "https://cattle-monitoring-system-xi.vercel.app",
    repoUrl: "https://github.com/vivek-ambariya/cattle_monitoring_system",
  },
  {
    num: "04",
    stack: "scikit-learn · Flask",
    title: "Cattle Health & Milk-Yield Prediction",
    description:
      "A Random Forest model served through a Flask API — the prediction layer the dashboard reads from.",
    repoUrl: "https://github.com/vivek-ambariya/Cattle_milk_AI-based-solution-hackthon",
  },
  {
    num: "05",
    stack: "Java · JDBC · MySQL · JavaMail",
    title: "Nomads Café Management System",
    description:
      "Desktop POS with user authentication, loyalty rewards, Happy Hour discounts and date-filtered sales reports, over custom HashMap, LinkedList and HashSet structures.",
    repoUrl: "https://github.com/vivek-ambariya/Nomads-Cafe-Management-system",
  },
]

export const SKILL_GROUPS: SkillGroup[] = [
  { title: "Languages", items: "Python · JavaScript · Java · SQL · HTML & CSS" },
  { title: "Frontend", items: "React · Vite · Tailwind CSS · component state · responsive layout" },
  {
    title: "Backend",
    items: "Django · Django REST Framework · Django Channels · Flask · Node & Express · WebSockets · JWT auth · Razorpay",
  },
  { title: "ML & AI", items: "scikit-learn (Random Forest) · OpenCV · EasyOCR · ChromaDB · vector embeddings · Ollama" },
  { title: "Data & tooling", items: "MySQL · JDBC · Git & GitHub · Vercel · JavaMail" },
]
