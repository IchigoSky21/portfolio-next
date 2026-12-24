// Everything else on the page: experience, credentials, skills, contact links.

export const site = {
  name: "IchigoSky21",
  fullName: "Haposan Emmanuel Tobias",
  // Change this to your real address after the first Vercel deploy (used for link previews)
  url: "https://portfolio-next-hazel-eta.vercel.app",
  email: "hetobias05@gmail.com",
  github: "https://github.com/IchigoSky21",
  linkedin: "https://www.linkedin.com/in/haposan-emmanuel-tobias-903b77325",
  // Put a square photo at public/images/me.webp (about 600x600) and set this to "/images/me.webp"
  photo: null as string | null,
  // Put a 4:3 campus photo at public/images/campus.webp (about 900x675) and set this to "/images/campus.webp"
  campusPhoto: null as string | null,
};

export const experience = [
  {
    when: "NOW",
    title: "Software Engineering Student",
    text: "Binus University — focusing on software engineering, machine learning, computer vision, NLP, and project development.",
  },
  {
    when: "Team projects",
    title: "Machine Learning, CV & NLP Teamwork",
    text: "Worked in student teams on HearSight (speech recognition), an informal-Indonesian RAG study (deep learning), MindScan (NLP), Pothole Detection (computer vision), and Fraud Detection (machine learning), from classical pipelines such as TF-IDF, HOG/LBP with SVM, and Random Forest to fine-tuned Whisper and IndoBART models.",
  },
  {
    when: "Research",
    title: "Household Electricity Forecasting Paper",
    text: "Academic research on forecasting household electricity consumption and optimizing costs for Indonesian households, using XGBoost and Linear Programming.",
  },
  {
    when: "Coursework",
    title: "Software Process Improvement Review",
    text: "Group review of the Binusmaya learning management system for a Software Engineering course, using the CMM and PDCA frameworks to assess and improve its processes.",
  },
  {
    when: "Self-directed",
    title: "Independent Web Development",
    text: "Designed, built, and deployed web apps and PWAs on my own, including Miscipher, GIFTo, Citation Generator, Kata Harian, and Birthday Card Generator, using vanilla JavaScript, Svelte, public APIs, and free-tier hosting.",
  },
];

// Newest first. image: one uncropped certificate image (about 1600px wide) in public/images/certs/.
// verify: only for a link anyone can open.
export type Credential = {
  title: string;
  issuer: string;
  date: string; // YYYY-MM-DD
  image: string;
  width: number;
  height: number;
  verify?: string;
};

export const credentials: Credential[] = [
  {
    title: "Gemini Certified University Student",
    issuer: "Google for Education",
    date: "2026-12-24",
    image: "/images/certs/gemini-student.webp",
    width: 1600,
    height: 1236,
  },
  {
    title: "Power BI for Beginners",
    issuer: "Simplilearn SkillUp",
    date: "2026-12-05",
    image: "/images/certs/power-bi.webp",
    width: 1600,
    height: 1131,
  },
  {
    title: "Foundational C# with Microsoft",
    issuer: "freeCodeCamp",
    date: "2026-11-13",
    image: "/images/certs/csharp.webp",
    width: 1600,
    height: 1080,
    verify: "https://www.freecodecamp.org/certification/ichigoskywolf/foundational-c-sharp-with-microsoft",
  },
  {
    title: "Elements of AI",
    issuer: "Univ. of Helsinki",
    date: "2026-09-21",
    image: "/images/certs/elements-of-ai.webp",
    width: 1600,
    height: 1131,
    verify: "https://certificates.mooc.fi/validate/vwh02vu1nkn",
  },
  {
    title: "Azure AI Fundamentals (AI\u2011900) Training",
    issuer: "Microsoft × BINUS",
    date: "2026-03-03",
    image: "/images/certs/ai-900.webp",
    width: 1600,
    height: 1133,
  },
];

export const skills = [
  { group: "Web", color: "blue", items: ["HTML", "CSS", "JavaScript", "PWA", "Vercel"] },
  { group: "Machine Learning", color: "red", items: ["Python", "Random Forest", "XGBoost", "SVM", "Logistic Regression"] },
  { group: "CV / NLP", color: "green", items: ["HOG", "LBP", "TF-IDF", "Text Analysis"] },
  { group: "Academic", color: "yellow", items: ["IEEE", "APA", "Paper", "Poster"] },
] as const;
