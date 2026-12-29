export const profile = {
  name: "Sudharsan Balaji",
  shortName: "Sudh Balaji",
  role: "Software Engineer",
  location: "Dallas, TX",
  email: "sudhb38@gmail.com",
  github: "https://github.com/sudh-balaji",
  linkedin: "https://www.linkedin.com/in/sudhbalaji/",
  summary:
    "I build reliable software end to end, with a focus on the backend: data pipelines, APIs, and the auth and testing that keep them safe in production. I work across Python, TypeScript, SQL, and AWS, and I currently write Apex at Jade Global.",
};

export const skills = [
  { group: "Languages", items: ["Python", "SQL", "Java", "TypeScript", "JavaScript", "Apex", "SOQL", "C", "C++", "HTML/CSS"] },
  { group: "Backend & Data", items: ["FastAPI", "Django", "PostgreSQL", "Prisma", "Supabase", "DynamoDB", "Pandas", "NumPy"] },
  { group: "Cloud & DevOps", items: ["AWS Lambda", "S3", "IAM", "CloudWatch", "Cognito", "Amplify", "Docker", "GitHub Actions", "CI/CD", "Git"] },
  { group: "Testing & Tools", items: ["Vitest", "Apex test classes", "React", "Next.js", "Tailwind CSS", "Salesforce", "DBeaver", "Twilio API"] },
];

export const certifications = ["AWS Certified Cloud Practitioner", "Salesforce Agentforce Specialist"];

export const experience = [
  {
    company: "Jade Global",
    title: "Associate Consultant",
    location: "Dallas, TX",
    dates: "Apr 2026 – Present",
    points: [
      "Reworked the Apex order fulfillment logic that routes each order to the correct fulfillment site, and wrote an Apex test class covering the new routing rules.",
      "Monitored, debugged and fixed Apex batch jobs processing millions of records during a sandbox refresh, tracing why records were being skipped and making sure every record was processed.",
    ],
  },
  {
    company: "Agile Engine",
    title: "Assistant Project Manager",
    location: "Remote (Dallas, TX)",
    dates: "Aug 2025 – Mar 2026",
    points: [
      "Led tech-debt cleanup of 300+ permission sets and 15+ Salesforce profiles and contributed Apex development, strengthening security posture.",
      "Wrote technical documentation for Apex code behind SMS messaging workflows, speeding developer onboarding.",
      "Coordinated release scope through daily stand-ups and weekly stakeholder updates.",
    ],
  },
  {
    company: "Inovar Packaging Group",
    title: "Data Analyst & ERP Intern",
    location: "Dallas, TX",
    dates: "Jun 2025 – Aug 2025",
    points: [
      "Wrote Python scripts to benchmark GET and POST response times on REST APIs for enterprise resources (customers, employees, and transactions); queried multiple enterprise databases with SQL for reporting.",
    ],
  },
  {
    company: "Inovar Packaging Group",
    title: "Software Engineering Intern",
    location: "Dallas, TX",
    dates: "Jun 2023 – Aug 2023",
    points: [
      "Built a Django backend service that runs Python scrapers on news sites such as CNN and Labels & Labeling, and integrated it into a larger automation microservice.",
      "Turned the scraped articles into a recurring email digest sent through the Twilio API.",
    ],
  },
];

export const projects = [
  {
    title: "Fantasy Esports Platform",
    subtitle: "Full-Stack Web Application",
    stack: ["TypeScript", "Next.js", "Prisma", "PostgreSQL", "Supabase", "Docker", "GitHub Actions"],
    points: [
      "Daily GitHub Actions pipeline runs a Dockerized vlr.gg scraper and syncs data into PostgreSQL with idempotent, auto-retrying jobs, feeding a scoring engine that turns per-map player stats into fantasy points.",
      "Real-time snake draft, weekly lineups, and head-to-head matchups built on Next.js Server Actions and Supabase Realtime over a 16-model Prisma/PostgreSQL schema.",
      "Every Server Action secured with session-based auth, league-level authorization, and input validation; database locked behind row-level security.",
      "CI runs a 300+ test Vitest suite plus security and dependency checks, with code review on every pull request.",
    ],
    github: "https://github.com/sudh-balaji/fantasy-esports",
    live: "https://fantasyesports.vercel.app",
    featured: true,
  },
  {
    title: "RAG Document Q&A",
    subtitle: "Small Language Model Application",
    stack: ["Python", "FastAPI", "AWS S3", "PyTorch", "Hugging Face", "LangChain"],
    points: [
      "FastAPI backend with REST endpoints for document upload, preprocessing, and RAG pipeline integration, storing documents on AWS S3 via Boto3.",
      "Answers user queries from uploaded documents using the DistilBART-CNN model.",
    ],
  },
];

export const moreProjects = [
  { title: "Library Management System", github: "https://github.com/sudh-balaji/Library-management-system" },
  { title: "Growin Buds", github: "https://github.com/hxpathak/Growin-Buds" },
  { title: "Connect 4 (Assembly)", github: "https://github.com/sudh-balaji/Connect-4" },
];

export const education = {
  school: "University of Texas at Dallas",
  degree: "B.S. Computer Science",
  dates: "May 2025",
  detail: "GPA 3.5 · Dean's List",
  coursework: [
    "Advanced Data Structures & Algorithms",
    "Operating Systems",
    "Software Engineering",
    "Database Systems",
    "Systems Programming in UNIX",
  ],
};
