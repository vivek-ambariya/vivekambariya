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

export type PixelProofStep = {
  num: string
  label: string
  sublabel: string
  caption: string
  sys: Array<"clip" | "fusion" | "cam" | "rob">
  lanes: {
    frontend: [string, boolean]
    inference: [string, boolean]
    eval: [string, boolean]
  }
}

export const PIXELPROOF_STEPS: PixelProofStep[] = [
  {
    num: "01",
    label: "Ingest",
    sublabel: "Upload / CLI",
    caption:
      "An image enters via the React dropzone or predict.py. Both call the exact same src/inference.py module so CLI and API predictions match to 6 decimal places.",
    sys: ["clip"],
    lanes: {
      frontend: ["Drops image into React upload zone", true],
      inference: ["FastAPI receives bytes, normalizes frame", true],
      eval: ["Parity verified against CLI predict.py", false],
    },
  },
  {
    num: "02",
    label: "Backbone",
    sublabel: "CLIP + ResNet50",
    caption:
      "Frozen CLIP ViT-B/16 extracts semantic embeddings through a 197K-parameter calibrated head (0.9851 ROC-AUC in-distribution, 0.9410 unseen ProGAN at FPR ≤ 5%).",
    sys: ["clip", "fusion"],
    lanes: {
      frontend: ["Displays calibrated probability bar", false],
      inference: ["Runs CLIP ViT-B/16 (T=0.7813, thr=0.7833)", true],
      eval: ["0.9851 CIFAKE · 0.9410 unseen ProGAN", true],
    },
  },
  {
    num: "03",
    label: "Fusion",
    sublabel: "Spatial + Freq",
    caption:
      "A 3-stream model concatenates ResNet50 spatial features with 10 hand-built FFT/DCT frequency features and 8 Laplacian residual noise features into a 2066-d vector.",
    sys: ["fusion"],
    lanes: {
      frontend: ["Prepares frequency & noise summary", false],
      inference: ["Fuses ResNet50 + 10 FFT/DCT + 8 Laplacian", true],
      eval: ["0.9884 ResNet50 · GenImage native split", true],
    },
  },
  {
    num: "04",
    label: "Grad-CAM",
    sublabel: "Grounded cues",
    caption:
      "Computes a spatial Grad-CAM heat-map over the frame and emits measurement-derived text explaining where the signal comes from — never free-form LLM prose.",
    sys: ["cam"],
    lanes: {
      frontend: ["Overlays interactive Grad-CAM heat-map", true],
      inference: ["Extracts spatial attributions & cue stats", true],
      eval: ["Grounded measurements, zero hallucination", false],
    },
  },
  {
    num: "05",
    label: "Robustness",
    sublabel: "9 degradations",
    caption:
      "Benchmarked across JPEG q90–q30, ½ & ¼ resize, screenshot-share, and light edits — showing ResNet50 is ~8× more robust (−0.0059 vs −0.0455 mean AUC delta).",
    sys: ["rob", "fusion"],
    lanes: {
      frontend: ["Reports likelihood with confidence caveat", true],
      inference: ["Flags compression calibration drift", false],
      eval: ["9-condition grid across CIFAKE & ProGAN", true],
    },
  },
]

export const PIXELPROOF_SYSTEMS = [
  { id: "clip" as const, title: "CLIP ViT-B/16", desc: "0.9851 AUC · 197K-param calibrated head" },
  { id: "fusion" as const, title: "RESNET50 + 3-STREAM", desc: "0.9884 AUC · 2066-d FFT & Laplacian fusion" },
  { id: "cam" as const, title: "GRAD-CAM EXPLAINER", desc: "Heat-map overlay + measurement-derived text" },
  { id: "rob" as const, title: "ROBUSTNESS GRID", desc: "9 degradations · JPEG & resize drift analysis" },
]

export const PIXELPROOF_DETAILS = [
  {
    label: "Explainability",
    text: "Grad-CAM heat-maps paired with grounded, measurement-derived text explaining the spatial and frequency cues behind each probability — never free-form LLM prose.",
  },
  {
    label: "Dataset fix",
    text: "Trained on CIFAKE (24K CLIP / 12K ResNet50) plus native-resolution GenImage (Midjourney + ImageNet) so 'sharpness' cannot act as a shortcut for 'AI-generated', with ProGAN held out as a true unseen-generator split.",
  },
  {
    label: "Inference & API",
    text: "Single shared src/inference.py module used by both the CLI (predict.py) and FastAPI (uvicorn src.api:app) so offline predictions and web responses match to 6 decimal places.",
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
    badge: "B2B · Carbon-Aware",
    stack: "Next.js 16 · Express · TypeScript · MongoDB · Socket.io",
    title: "ReLoop — Circular Packaging Exchange",
    description:
      "B2B exchange for surplus industrial packaging that scores every match on net carbon rather than diverted tonnage. Computes a per-lot break-even haul radius and suppresses trades whose freight emissions exceed reuse savings.",
    subtext: "Modular monolith with Zod validation, rate limiting, emission-factor versioning, and Socket.io realtime notifications.",
    repoUrl: "https://github.com/vivek-ambariya/ReLoop",
  },
  {
    num: "03",
    badge: "Full-stack · AI Ops",
    stack: "Python · SQLite (WAL) · Groq API · Razorpay · React · TypeScript",
    title: "Daily Brew — AI Support & Storefront Platform",
    description:
      "Customer storefront with interactive physics menu, 3D product shelf, HMAC-SHA256 Razorpay checkout, and Brew Buddy cost/quality optimization, paired with a PIN-gated Support Ops console.",
    subtext: "Includes 14-day revenue charts, AWB/order lookup, editable status replies, and >7d delay / repeat-ticket flags.",
    repoUrl: "https://github.com/vivek-ambariya/Daily-Brew",
  },
  {
    num: "04",
    badge: "In progress · 5-year dataset",
    stack: "Flask · MySQL · React · Vite",
    title: "AIRINDEX — India Air Quality Explorer",
    description:
      "Five years of Indian air quality across CPCB/OpenAQ monitoring stations on an interactive map, built with open data-provenance accounting and zero paid cloud dependencies.",
    subtext: "Currently in progress — active development, not yet completed.",
    repoUrl: "https://github.com/vivek-ambariya/Airindex",
  },
  {
    num: "05",
    badge: "Live on Vercel",
    stack: "React · Node · Express · MySQL",
    title: "AI Cattle Monitoring Dashboard",
    description:
      "Milk production tracking with volume, quality and temperature; health-risk alerts, trend charts and CSV export.",
    demoUrl: "https://cattle-monitoring-system-xi.vercel.app",
    repoUrl: "https://github.com/vivek-ambariya/cattle_monitoring_system",
  },
  {
    num: "06",
    stack: "Java · JDBC · MySQL · JavaMail",
    title: "Nomads Café Management System",
    description:
      "Desktop POS with user authentication, loyalty rewards, Happy Hour discounts and date-filtered sales reports, over custom HashMap, LinkedList and HashSet structures.",
    repoUrl: "https://github.com/vivek-ambariya/Nomads-Cafe-Management-system",
  },
  {
    num: "07",
    badge: "Open-source contributor · freellmapihub.com",
    stack: "Open Source · Dataset · JSON",
    title: "free-llm-api-hub — Verified Free-Tier LLM Directory",
    description:
      "Contributed to a continuously-verified, machine-readable open-source dataset of free-tier and trial-credit LLM APIs for developers, with provider entries dated and sourced directly from official docs.",
    demoUrl: "https://freellmapihub.com/",
    repoUrl: "https://github.com/vivek-ambariya/free-llm-api-hub",
  },
]

export const SKILL_GROUPS: SkillGroup[] = [
  { title: "Languages", items: "Python · TypeScript · JavaScript · Java · SQL · HTML & CSS" },
  { title: "Frontend", items: "React · Next.js · Vite · Tailwind CSS · component state · responsive layout" },
  {
    title: "Backend",
    items:
      "Django · Django REST Framework · Django Channels · FastAPI · Flask · Node & Express · WebSockets / Socket.io · JWT auth · Razorpay",
  },
  { title: "ML & AI", items: "scikit-learn (Random Forest) · CLIP · Grad-CAM · OpenCV · EasyOCR · ChromaDB · Groq · Ollama" },
  { title: "Data & tooling", items: "MySQL · SQLite · MongoDB · JDBC · Docker · Git & GitHub · Vercel" },
]
