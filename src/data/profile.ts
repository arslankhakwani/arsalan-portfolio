export interface ExperienceRole {
  role: string;
  company: string;
  employmentType: string;
  start: { year: number; month: number };
  highlights: string[];
}

const experience = {
  laravel: {
    role: "Junior Laravel Developer",
    company: "OsSo Ai",
    employmentType: "Full-time",
    start: { year: 2025, month: 6 },
    highlights: [
      "Develop and maintain Laravel modules and RESTful APIs backed by relational MySQL schemas and Eloquent ORM.",
      "Implement authentication, authorization middleware, role-based access control, and request validation.",
      "Build multi-tenant business modules with tenant-specific data isolation.",
      "Deliver real-time notifications with Laravel Events, Broadcasting, and Pusher private channels.",
      "Build configurable reporting APIs and dashboard widgets with dynamic aggregation and scheduled data preparation.",
      "Automate backend processes with Laravel Scheduler and Artisan commands.",
      "Develop product attributes, variants, and related-product recommendations, and integrate third-party APIs using OAuth 2.0 where applicable.",
      "Collaborate with frontend developers on API integration, debugging, and feature delivery using Git and GitHub.",
    ],
  },
  dotnet: {
    role: "Freelance .NET Developer",
    company: "Self-Employed",
    employmentType: "Freelance",
    start: { year: 2024, month: 11 },
    highlights: [
      "Develop database-driven e-commerce and school management applications using C#, ASP.NET MVC, and ASP.NET Core MVC.",
      "Implement business logic with layered architecture and dependency injection.",
      "Design SQL Server schemas and use Entity Framework and Entity Framework Core for data access.",
      "Write stored procedures and optimize data access with LINQ and SQL Server indexing.",
      "Implement authentication, role-based authorization, and server-side validation.",
      "Troubleshoot application issues and manage source code with Git and GitHub.",
    ],
  },
} satisfies Record<string, ExperienceRole>;

const name = "Muhammad Arsalan";
const location = "Islamabad, Pakistan";
const role = "Backend Developer";
const stack = "PHP, Laravel & ASP.NET Core";
const primaryTitle = "PHP | Laravel Backend Developer";
const secondaryTitle = "C# | ASP.NET Core | .NET Developer";
const phone = "+92 313 9316111";

export const profile = {
  name,
  brandName: "Arsalan",
  role,
  stack,
  title: `${role} | ${stack}`,
  siteTitle: `${name} | Laravel & .NET Developer`,
  themeColor: "#2563EB",
  siteDescription: `Backend Developer based in ${location}, specializing in PHP, Laravel, ASP.NET Core, RESTful APIs, multi-tenant applications, MySQL and SQL Server.`,
  tagline: "Laravel backend development and freelance ASP.NET development.",
  footerStack: "PHP · Laravel · ASP.NET Core",
  location,
  locationNote: "Open to remote & relocation",
  heroBadge: `${name} · ${location}`,
  heroRoles: [primaryTitle, secondaryTitle],
  heroSummary:
    "I build backend systems, RESTful APIs, and database-driven web applications, including multi-tenant platforms, e-commerce workflows, real-time notifications, and scheduled automation.",
  email: "arslankhakwani001@gmail.com",
  phone,
  links: {
    github: "https://github.com/arslankhakwani",
    linkedin: "https://www.linkedin.com/in/muhammad-arsalan-b0357a363",
    portfolio: "https://arsalan-khakwani-portfolio.vercel.app",
    telephone: `tel:${phone.replaceAll(" ", "")}`,
  },
  // The revision is the first 8 characters of the PDF's SHA-256 hash.
  resumes: [
    {
      label: "Laravel CV",
      fileName: "Muhammad-Arsalan-Laravel-CV.pdf",
      revision: "ff79e791",
    },
    {
      label: ".NET CV",
      fileName: "Muhammad-Arsalan-DotNet-CV.pdf",
      revision: "ebecbe6a",
    },
  ].map((resume) => ({
    ...resume,
    href: `/cv/${resume.fileName}?v=${resume.revision}`,
  })),
  workSummary: `Full-time Laravel development at ${experience.laravel.company} and freelance development with ASP.NET MVC and ASP.NET Core MVC.`,
  summary: [
    `I’m a backend developer based in ${location}. I work full-time as a ${experience.laravel.role} at ${experience.laravel.company} and build database-driven web applications as a freelance .NET developer.`,
    "My work includes RESTful APIs, multi-tenant business applications, task management, e-commerce, and configurable reporting. I use MySQL and SQL Server for relational data design and query optimization, and I’ve implemented authentication, role-based access, real-time notifications, scheduled automation, and third-party API integrations.",
  ],
  skillsIntro: `I work with PHP, Laravel, and MySQL at ${experience.laravel.company}. I use C#, ASP.NET MVC, ASP.NET Core MVC, and SQL Server for freelance projects.`,
  experience,
  laravelImplementations: [
    {
      title: "Product Catalog and Recommendation System",
      points: [
        "Modeled dynamic product attributes, their values, and product variants. Linked products to attributes and supported manually curated related products.",
        "Within the in-stock group, recommendations rank manually related products first, then weighted attribute matches, then category matches. The out-of-stock group follows in the same order. Ranking uses stock availability and the relevance of each relationship.",
      ],
    },
    {
      title: "Third-Party API Integrations",
      points: [
        "Square API: authenticated requests to the Square Sandbox, retrieved business locations, and handled API responses.",
        "Zoom API: used OAuth 2.0 access tokens to make API requests on behalf of authorized users and retrieve their profiles.",
      ],
    },
  ],
  languages: ["English", "Urdu", "Pashto", "Saraiki"],
  education: {
    degree: "Bachelor of Science in Computer Science (BSCS)",
    level: "Bachelor's",
    period: "2020 – 2024",
  },
  faqs: [
    {
      question: "What roles are you open to?",
      answer:
        "I’m looking primarily for PHP and Laravel backend roles focused on APIs, relational data, and application logic. I’m also open to .NET backend and MVC opportunities.",
    },
    {
      question: "Are you open to remote work?",
      answer: `Yes. I’m based in ${location}, and I’m open to remote roles and relocation.`,
    },
    {
      question: "How quickly can you start?",
      answer: `I work full-time at ${experience.laravel.company}. Please get in touch to discuss availability and a start date.`,
    },
  ],
};
