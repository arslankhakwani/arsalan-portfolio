import { createPageMetadata } from "@/lib/metadata";
import { connection } from "next/server";
import { PageHeader } from "@/components/PageHeader";
import { AboutSection } from "@/components/AboutSection";
import { SkillsSection } from "@/components/SkillsSection";
import { profile } from "@/data/profile";
import { getExperienceSnapshot } from "@/lib/experience";

export const metadata = createPageMetadata({
  path: "/about",
  title: "About",
  description: `About ${profile.name}, ${profile.experience.laravel.role} at ${profile.experience.laravel.company} and freelance .NET developer. Explore his backend skills and education.`,
});

export default async function AboutPage() {
  await connection();
  const { laravel, dotnet } = getExperienceSnapshot();

  return (
    <>
      <PageHeader
        label="About Me"
        headline={profile.title}
        subline={profile.workSummary}
      />
      <AboutSection laravelDuration={laravel.duration.label} dotnetDuration={dotnet.duration.label} />
      <SkillsSection />
    </>
  );
}
