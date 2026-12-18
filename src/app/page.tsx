import { HeroSection } from "@/components/HeroSection";
import { StatsStrip, type StatItem } from "@/components/StatsStrip";
import { SelectedWork } from "@/components/SelectedWork";
import { HomeSkillsPreview } from "@/components/HomeSkillsPreview";
import { HomeCtaSection } from "@/components/HomeCtaSection";
import { getAllProjects } from "@/lib/projects";
import { getExperienceSnapshot } from "@/lib/experience";
import { profile } from "@/data/profile";
import { createPageMetadata } from "@/lib/metadata";
import { connection } from "next/server";

export const metadata = createPageMetadata({ path: "/" });

export default async function HomePage() {
  await connection();
  const projects = getAllProjects();
  const { laravel, dotnet } = getExperienceSnapshot();

  const stats: StatItem[] = [
    ...[
      { duration: laravel.duration, label: "Full-time Laravel experience" },
      { duration: dotnet.duration, label: "Freelance .NET experience" },
    ].map(({ duration, label }) => ({
      value: duration.label,
      label,
      numericValue: duration.years || undefined,
      suffix: duration.years === 1 ? "+ year" : "+ years",
    })),
    { value: String(projects.length), numericValue: projects.length, label: "Projects" },
    { value: profile.experience.laravel.company, label: "Current employer", isTag: true },
  ];

  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    url: profile.links.portfolio,
    jobTitle: profile.title,
    description: profile.siteDescription,
    address: profile.location,
    email: profile.email,
    telephone: profile.phone,
    sameAs: [profile.links.github, profile.links.linkedin],
    knowsLanguage: profile.languages,
    worksFor: {
      "@type": "Organization",
      name: laravel.company,
    },
    hasOccupation: [
      { "@type": "Occupation", name: laravel.role, description: "Full-time Laravel backend development." },
      { "@type": "Occupation", name: dotnet.role, description: "Self-employed ASP.NET MVC and ASP.NET Core MVC development." },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }}
      />
      <HeroSection laravelDuration={laravel.duration.label} dotnetDuration={dotnet.duration.label} />
      <StatsStrip stats={stats} />
      <SelectedWork
        projects={projects}
        showSectionHeader
        showCaseStudyBanner={false}
      />
      <HomeSkillsPreview />
      <HomeCtaSection />
    </>
  );
}
