// Projects shown on the site, in display order (put your best work first).
// Only the first PROJECT_LIMIT cards show at first; the rest appear behind "Show more".
//
// To add a project, copy one object below and change it:
// - image: a 1000x500 WebP in public/images/ (optional)
// - commits: how many commits you have in the repo. The live number from GitHub replaces it;
//   this one only shows when GitHub can't be reached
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
  commits?: number;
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
    slug: "miscipher",
    title: "Miscipher",
    kind: "Web · Personal",
    category: "web",
    summary: "See what leaks when strong encryption is used wrong.",
    tags: ["Svelte 5", "TypeScript", "WebCrypto", "Vite"],
    image: "/images/miscipher.webp",
    demo: "https://miscipher.vercel.app/",
    repo: "https://github.com/IchigoSky21/miscipher",
    commits: 7,
    detail: {
      about:
        "An interactive lab about strong encryption used the wrong way. Visitors play the attacker, see what leaks, then switch to the correct version. Everything runs in the browser, in Indonesian and English.",
      highlights: [
        "Three modules: ECB patterns, nonce reuse, and AES-GCM message forgery",
        "Forged messages are checked by real AES-GCM decryption from WebCrypto",
        "A code-review challenge with eight snippets",
      ],
    },
  },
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
    commits: 39,
    detail: {
      about:
        "AI-powered gift recommendation web app with an editorial design approach, PWA support, and deployment on Vercel.",
    },
  },
  {
    slug: "neuroevolution",
    title: "Neuroevolution Playground",
    kind: "Machine Learning · Personal",
    category: "ml",
    summary: "Agents that learn to play games through evolution.",
    tags: ["Vanilla JS", "NEAT", "Canvas"],
    image: "/images/neuroevolution.webp",
    demo: "https://ichigosky21.github.io/neuroevolution/",
    repo: "https://github.com/IchigoSky21/neuroevolution",
    commits: 11,
    detail: {
      about:
        "Watch agents learn Flappy, Snake, and a racing game from random brains, with no dataset and no backpropagation. NEAT evolves both the weights and the structure of each neural network, live on screen.",
      highlights: [
        "NEAT with crossover, speciation, and fitness sharing",
        "Live fitness chart, network topology, and species view",
        "Save the best brain or export it as JSON",
      ],
    },
  },
  {
    slug: "hearsight",
    title: "HearSight",
    kind: "Speech Recognition · Team",
    category: "ml",
    summary: "Real-time Indonesian captions that run locally.",
    tags: ["Python", "FastAPI", "WebSocket", "Whisper"],
    image: "/images/hearsight.webp",
    repo: "https://github.com/Matt-2006/HearSight",
    commits: 7,
    detail: {
      about:
        "A real-time captioning app for people who find speech hard to follow, such as in lectures or meetings. A Whisper small model fine-tuned on Indonesian speech runs on the user's own computer, without an external speech API.",
      highlights: [
        "Partial captions while you speak, final text after a pause",
        "Falls back from GPU to CPU automatically",
        "Session summary with speed, latency, and a transcript download",
      ],
    },
  },
  {
    slug: "kata-harian",
    title: "Kata Harian",
    kind: "Web · Personal",
    category: "web",
    summary: "A daily Wordle-style game in Indonesian.",
    tags: ["Vanilla JS", "PWA", "Python"],
    image: "/images/kata-harian.webp",
    demo: "https://ichigosky21.github.io/wordle/",
    repo: "https://github.com/IchigoSky21/wordle",
    commits: 8,
    detail: {
      about:
        "An Indonesian word-guessing game with a new word every midnight (WIB), the same for every player. It works offline after the first visit.",
      highlights: [
        "Four modes, including one for words with affixes",
        "Statistics, streaks, and spoiler-free sharing",
        "High-contrast mode and screen reader labels",
      ],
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
    repo: "https://github.com/IchigoSky21/generate-citation",
    commits: 117,
    detail: {
      about:
        "A web utility for generating IEEE and APA citations, fetching academic metadata, and streamlining the reference workflow.",
    },
  },
  {
    slug: "indonesian-rag",
    title: "Informal Indonesian RAG",
    kind: "Deep Learning · Team",
    category: "research",
    summary: "Does rewriting casual questions improve FAQ search?",
    tags: ["IndoBART-v2", "RAG", "Qwen2.5", "Python"],
    image: "/images/indonesian-rag.webp",
    repo: "https://github.com/IchigoSky21/deep-learning",
    commits: 12,
    detail: {
      about:
        "A Deep Learning course project testing whether a small model that rewrites casual Indonesian questions into formal ones improves a lightweight question-answering system.",
      highlights: [
        "Text similarity to formal Indonesian rose from 65.45 to 78.46 chrF",
        "No reliable gain in retrieval or answer quality on a small set of 30 FAQs",
        "Results compared with raw, rule-based, and human-written queries",
      ],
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
    commits: 43,
    detail: {
      about:
        "An interactive birthday card generator with randomized themes, an animated unlock sequence, background music, and PNG export.",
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
    commits: 75,
    detail: {
      about: "A machine learning app that helps flag potentially fraudulent transactions using Random Forest.",
    },
  },
  {
    slug: "tokokita",
    title: "TokoKita",
    kind: "Web · Team",
    category: "web",
    summary: "Sales and inventory tracker for small businesses.",
    tags: ["Vanilla JS", "PWA", "localStorage", "SheetJS"],
    image: "/images/tokokita.webp",
    demo: "https://ichigosky21.github.io/umkm-Ledger/",
    repo: "https://github.com/IchigoSky21/umkm-Ledger",
    commits: 13,
    detail: {
      about:
        "A client-side PWA for Indonesian small businesses (UMKM) to track sales, expenses, and inventory, with break-even progress and Excel export.",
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
