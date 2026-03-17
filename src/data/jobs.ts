import type { Job } from "../types/job";

export const JOBS: Job[] = [
  {
    id: "job_001",
    title: "Frontend Engineer (React)",
    department: "Engineering",
    location: "Remote (Africa/Europe overlap)",
    type: "Full-time",
    summary:
      "Build crisp, accessible UI with modern React patterns and a performance-first mindset.",
    responsibilities: [
      "Implement responsive UI for core product flows",
      "Collaborate with design to polish interactions and states",
      "Write maintainable components and reusable patterns",
      "Own quality via lightweight tests and review discipline"
    ],
    requirements: [
      "Strong React fundamentals (state, effects, composition)",
      "Comfortable with TypeScript and CSS tooling (Tailwind a plus)",
      "Attention to UX details: loading, empty, error states",
      "Experience shipping production features end-to-end"
    ]
  },
  {
    id: "job_002",
    title: "Backend Engineer (Node)",
    department: "Engineering",
    location: "Lagos, NG (Hybrid)",
    type: "Full-time",
    summary:
      "Design APIs that are predictable, secure, and easy to evolve as the product grows.",
    responsibilities: [
      "Design and implement REST endpoints",
      "Improve observability, error handling, and performance",
      "Work with product to refine requirements and tradeoffs"
    ],
    requirements: [
      "Experience building APIs (Node/Express, NestJS, or similar)",
      "Solid database fundamentals (Postgres preferred)",
      "Understanding of auth, rate limiting, and API versioning"
    ]
  },
  {
    id: "job_003",
    title: "Product Designer",
    department: "Design",
    location: "Remote",
    type: "Contract",
    summary:
      "Shape a clean, modern interface with strong hierarchy, motion, and clarity.",
    responsibilities: [
      "Create Figma designs and lightweight prototypes",
      "Define components, tokens, and interaction states",
      "Partner with engineering to ship pixel-tight UI"
    ],
    requirements: [
      "Portfolio demonstrating shipped product work",
      "Strong typography and layout fundamentals",
      "Comfortable with design systems and component thinking"
    ]
  },
  {
    id: "job_004",
    title: "Data Analyst",
    department: "Data",
    location: "Remote (UTC±2 preferred)",
    type: "Full-time",
    summary:
      "Turn product usage into insights, dashboards, and experiments that drive decisions.",
    responsibilities: [
      "Build dashboards and recurring reporting",
      "Define metrics and track product funnels",
      "Partner with teams to design experiments"
    ],
    requirements: [
      "SQL proficiency and comfort with BI tools",
      "Ability to communicate insights clearly",
      "Experience with cohorting and basic statistical reasoning"
    ]
  },
  {
    id: "job_005",
    title: "Growth Marketer",
    department: "Marketing",
    location: "Remote",
    type: "Part-time",
    summary:
      "Own distribution experiments across content, partnerships, and lifecycle channels.",
    responsibilities: [
      "Run weekly acquisition experiments",
      "Improve activation and retention messaging",
      "Coordinate launch assets with product and design"
    ],
    requirements: [
      "Hands-on experience with growth experiments",
      "Strong copywriting and analytical thinking",
      "Comfortable measuring ROI and learning fast"
    ]
  },
  {
    id: "job_006",
    title: "Sales Development Representative",
    department: "Sales",
    location: "London, UK (Hybrid)",
    type: "Full-time",
    summary:
      "Qualify inbound leads and open conversations with the right accounts.",
    responsibilities: [
      "Run outbound sequences and handle inbound triage",
      "Qualify prospects and book demos",
      "Maintain accurate CRM notes and funnel hygiene"
    ],
    requirements: [
      "Clear communication and strong follow-up habits",
      "Comfort with targets and iterative improvement",
      "Prior SDR experience is a plus"
    ]
  },
  {
    id: "job_007",
    title: "Operations Associate",
    department: "Operations",
    location: "Abuja, NG (On-site)",
    type: "Contract",
    summary:
      "Keep projects moving smoothly with disciplined ops support and clear documentation.",
    responsibilities: [
      "Coordinate schedules, vendors, and logistics",
      "Document processes and maintain internal trackers",
      "Support cross-team execution on deadlines"
    ],
    requirements: [
      "Organized, reliable, and detail-oriented",
      "Comfortable with spreadsheets and basic reporting",
      "Strong written communication"
    ]
  },
  {
    id: "job_008",
    title: "Product Intern",
    department: "Product",
    location: "Remote",
    type: "Internship",
    summary:
      "Learn product discovery and delivery by supporting research, specs, and QA.",
    responsibilities: [
      "Write clear user stories and acceptance criteria",
      "Assist with user research and synthesis",
      "Support QA and release notes"
    ],
    requirements: [
      "Strong writing and curiosity",
      "Comfort with feedback and iteration",
      "Some experience with product work is a plus"
    ]
  }
];

