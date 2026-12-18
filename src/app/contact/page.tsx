import { createPageMetadata } from "@/lib/metadata";
import { connection } from "next/server";
import { PageHeader } from "@/components/PageHeader";
import { ContactSection } from "@/components/ContactSection";
import { FaqSection } from "@/components/FaqSection";
import { profile } from "@/data/profile";
import { getExperienceSnapshot } from "@/lib/experience";

export const metadata = createPageMetadata({
  path: "/contact",
  title: "Contact",
  description: `Contact ${profile.name} for Laravel backend and .NET opportunities, and find answers to common hiring questions.`,
});

export default async function ContactPage() {
  await connection();
  const { laravel, dotnet, overall } = getExperienceSnapshot();
  const faqs = [
    {
      question: "How much backend development experience do you have?",
      answer: `I have ${overall.label} of backend development experience. That includes ${laravel.duration.label} working full-time with Laravel at ${laravel.company} and ${dotnet.duration.label} as a freelance .NET developer. Both roles are ongoing.`,
    },
    ...profile.faqs,
  ];

  return (
    <>
      <PageHeader
        label="Contact"
        headline="Let's build something together."
        subline="Get in touch about PHP and Laravel backend roles or freelance ASP.NET development."
      />
      <ContactSection />
      <FaqSection items={faqs} />
    </>
  );
}
