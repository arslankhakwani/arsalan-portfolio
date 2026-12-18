import { createPageMetadata } from "@/lib/metadata";
import { PageHeader } from "@/components/PageHeader";
import { SelectedWork } from "@/components/SelectedWork";
import { getAllProjects } from "@/lib/projects";
import { profile } from "@/data/profile";

export const metadata = createPageMetadata({
  path: "/projects",
  title: "Projects",
  description: `Backend case studies by ${profile.name}, including multi-tenant Laravel applications and freelance ASP.NET MVC and ASP.NET Core MVC projects.`,
});

export default function ProjectsPage() {
  const projects = getAllProjects();

  return (
    <>
      <PageHeader
        label="My Work"
        headline="Laravel and .NET projects"
        subline="Explore task management, tenant-aware reporting, e-commerce, and school management projects."
      />
      <SelectedWork projects={projects} />
    </>
  );
}
