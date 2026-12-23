// Projects shown on the site, in display order (put your best work first).
// Only the first PROJECT_LIMIT cards show at first; the rest appear behind "Show more".
//
// To add a project, copy one object below and change it:
// - image: a 1000x500 WebP in public/images/ (optional)
// - detail: the text shown in the Details pop-up. `about` is required;
//   `highlights` and `role` are optional and show as their own sections.

export type Category = "web" | "ml" | "research";

export type Project = {
  slug: string;
  title: string;
  kind: string;
  category: Category;
  summary: string;
  tags: string[];
  image?: string;
  demo?: string;
  repo?: string;
  detail: {
    about: string;
    highlights?: string[];
    role?: string;
  };
};

export const PROJECT_LIMIT = 6;

export const FILTERS: { id: "all" | Category; label: string }[] = [
  { id: "all", label: "All" },
  { id: "web", label: "Web" },
  { id: "ml", label: "ML / AI" },
  { id: "research", label: "Research" },
];

export const projects: Project[] = [
  {
    slug: "gifto",
    title: "GIFTo",
    kind: "Web · Personal",
    category: "web",
    summary: "AI gift recommendations in a PWA.",
    tags: ["JavaScript", "PWA", "Vercel", "AI API"],
    image: "/images/gifto.webp",
    demo: "https://ai-gift-prediction.vercel.app/",
    repo: "https://github.com/IchigoSky21/ai-gift-prediction",
    detail: {
      about:
        "AI-powered gift recommendation web app with an editorial design approach, PWA support, and deployment on Vercel.",
    },
  },
  {
    slug: "citation-generator",
    title: "Citation Generator",
    kind: "Web · Personal",
    category: "web",
    summary: "Generate IEEE and APA citations.",
    tags: ["Vanilla JS", "CrossRef API", "PWA"],
    image: "/images/citation.webp",
    demo: "https://generate-sitation-app.vercel.app/",
    repo: "https://github.com/IchigoSky21/generate-sitation",
    detail: {
      about:
        "A web utility for generating IEEE and APA citations, fetching academic metadata, and streamlining the reference workflow.",
    },
  },
  {
    slug: "tokokita",
    title: "TokoKita",
    kind: "Web · Personal",
    category: "web",
    summary: "Sales and inventory tracker for small businesses.",
    tags: ["Vanilla JS", "PWA", "localStorage", "SheetJS"],
    image: "/images/tokokita.webp",
    demo: "https://ichigosky21.github.io/UMKM-Ledger/",
    repo: "https://github.com/IchigoSky21/umkm-Ledger",
    detail: {
      about:
        "A client-side PWA for Indonesian small businesses (UMKM) to track sales, expenses, and inventory, with break-even progress and Excel export.",
    },
  },
  {
    slug: "birthday-card",
    title: "Birthday Card Generator",
    kind: "Web · Personal",
    category: "web",
    summary: "Animated birthday cards, exportable as PNG.",
    tags: ["Vanilla JS", "CSS Animations", "Web Audio API", "html2canvas"],
    image: "/images/birthday.webp",
    demo: "https://ichigosky21.github.io/birthday-gift/",
    repo: "https://github.com/IchigoSky21/birthday-gift",
    detail: {
      about:
        "An interactive birthday card generator with randomized themes, an animated unlock sequence, background music, and PNG export.",
    },
  },
  {
    slug: "mindscan",
    title: "MindScan",
    kind: "NLP · Team",
    category: "ml",
    summary: "NLP text classification experiments.",
    tags: ["NLP", "TF-IDF", "Logistic Regression"],
    image: "/images/mindscan.webp",
    detail: {
      about: "An NLP project using TF-IDF and Logistic Regression for text classification experiments.",
    },
  },
  {
    slug: "pothole-detection",
    title: "Pothole Detection",
    kind: "Computer Vision · Team",
    category: "ml",
    summary: "Pothole detection with HOG, LBP, and SVM.",
    tags: ["HOG", "LBP", "SVM"],
    detail: {
      about: "A computer vision experiment using HOG, LBP, and SVM to detect potholes.",
    },
  },
  {
    slug: "fraud-detection",
    title: "Fraud Detection",
    kind: "Machine Learning · Team",
    category: "ml",
    summary: "Flagging suspicious transactions with Random Forest.",
    tags: ["Python", "Random Forest", "Streamlit"],
    image: "/images/fraud.webp",
    demo: "https://fraud-detection-app-oz629kbvyj8qzc7833krcn.streamlit.app/",
    repo: "https://github.com/IchigoSky21/fraud-detection-app",
    detail: {
      about: "A machine learning app that helps flag potentially fraudulent transactions using Random Forest.",
    },
  },
  {
    slug: "electricity-forecasting",
    title: "Electricity Forecasting",
    kind: "Research · Paper",
    category: "research",
    summary: "Household electricity forecasting and cost optimization.",
    tags: ["XGBoost", "Linear Programming", "Research"],
    detail: {
      about:
        "Research on household electricity consumption forecasting and cost optimization using XGBoost and Linear Programming.",
    },
  },
];
