import { createPageMetadata } from "@/lib/metadata";
import { connection } from "next/server";
import { PageHeader } from "@/components/PageHeader";
import { ExperienceSection } from "@/components/ExperienceSection";
import { HomeCtaSection } from "@/components/HomeCtaSection";
import { profile } from "@/data/profile";
import { getExperienceSnapshot } from "@/lib/experience";

export const metadata = createPageMetadata({
  path: "/experience",
  title: "Experience",
  description: `${profile.name}. ${profile.workSummary}`,
});

export default async function ExperiencePage() {
  await connection();
  const { laravel, dotnet } = getExperienceSnapshot();

  return (
    <>
      <PageHeader
        label="Experience"
        headline="Where I've contributed"
        subline={profile.workSummary}
      />
      <ExperienceSection jobs={[laravel, dotnet]} />
      <HomeCtaSection />
    </>
  );
}
