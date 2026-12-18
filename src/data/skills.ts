export interface SkillGroup {
  category: string;
  subtitle: string;
  icon: "server" | "database" | "code" | "wrench";
  items: string[];
}

const laravel = ["PHP", "Laravel"];
const dotnet = ["C#", "ASP.NET Core MVC", "ASP.NET MVC"];
const databases = ["MySQL", "Microsoft SQL Server"];
const orm = ["Eloquent ORM", "Entity Framework", "Entity Framework Core"];

export const skillGroups: SkillGroup[] = [
  {
    category: "Languages and Frameworks",
    subtitle: "Laravel and .NET",
    icon: "code",
    items: [...laravel, ...dotnet, ".NET", ".NET Core", "JavaScript"],
  },
  {
    category: "Backend and API Development",
    subtitle: "APIs, application logic, and access control",
    icon: "server",
    items: [
      "RESTful APIs", "MVC Architecture", "Object-Oriented Programming",
      "Laravel API Resources", "Middleware", "Authentication", "Authorization",
      "Role-Based Access Control (RBAC)", "Request Validation", "Server-Side Validation",
    ],
  },
  {
    category: "Databases and ORM",
    subtitle: "Relational modeling and data access",
    icon: "database",
    items: [
      ...databases, ...orm, "Laravel Query Builder", "LINQ", "Code-First Approach",
      "Database Migrations", "Seeders", "Pivot Tables", "Eager Loading",
      "Stored Procedures", "SQL Views", "SQL Joins", "Database Indexing",
      "Database Transactions", "Query Optimization",
    ],
  },
  {
    category: "Architecture and Automation",
    subtitle: "Tenant isolation, events, and scheduled work",
    icon: "server",
    items: [
      "Multi-Tenancy", "Stancl Tenancy", "Layered Architecture", "Dependency Injection",
      "Laravel Events", "Laravel Broadcasting", "Pusher", "Private Channels",
      "Laravel Scheduler", "Artisan Commands",
    ],
  },
  {
    category: "Third-Party Integrations",
    subtitle: "API authentication and integration",
    icon: "server",
    items: ["OAuth 2.0", "Square API", "Zoom API"],
  },
  {
    category: "Frontend Technologies",
    subtitle: "Server-rendered interfaces",
    icon: "code",
    items: ["Blade", "Razor Views", "HTML5", "CSS3", "Bootstrap"],
  },
  {
    category: "Development Tools",
    subtitle: "Version control, development, and debugging",
    icon: "wrench",
    items: [
      "Git", "GitHub", "Postman", "Composer", "Visual Studio Code", "Visual Studio",
      "SQL Server Management Studio (SSMS)",
    ],
  },
];

export const skillHighlights = {
  laravel: [...laravel, "RESTful APIs", "Multi-Tenancy", "Pusher"],
  dotnet: [...dotnet, "Entity Framework Core"],
  databases: [...databases, "Eloquent ORM", "LINQ"],
};
