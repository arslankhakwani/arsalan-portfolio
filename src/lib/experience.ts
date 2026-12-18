import { profile, type ExperienceRole } from "@/data/profile";

const portfolioCalendar = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Asia/Karachi",
  year: "numeric",
  month: "numeric",
});

const startDateFormat = new Intl.DateTimeFormat("en", {
  timeZone: "UTC",
  year: "numeric",
  month: "long",
});

function monthNumber({ year, month }: ExperienceRole["start"]) {
  return year * 12 + month - 1;
}

function formatExperienceDuration(totalMonths: number) {
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;
  const label = [
    years > 0 && `${years} ${years === 1 ? "year" : "years"}`,
    (months > 0 || years === 0) && `${months} ${months === 1 ? "month" : "months"}`,
  ].filter(Boolean).join(" ");

  return { years, label };
}

function describeRole(role: ExperienceRole, currentMonth: number) {
  const { year, month } = role.start;

  return {
    ...role,
    period: `${startDateFormat.format(Date.UTC(year, month - 1))} – Present`,
    duration: formatExperienceDuration(Math.max(0, currentMonth - monthNumber(role.start))),
  };
}

export type ExperienceEntry = ReturnType<typeof describeRole>;

export function getExperienceSnapshot(now = new Date()) {
  const parts = portfolioCalendar.formatToParts(now);
  const currentMonth = monthNumber({
    year: Number(parts.find(({ type }) => type === "year")?.value),
    month: Number(parts.find(({ type }) => type === "month")?.value),
  });

  const { laravel, dotnet } = profile.experience;
  // Both roles are ongoing, so their combined calendar span starts with the earlier role.
  const firstMonth = Math.min(monthNumber(laravel.start), monthNumber(dotnet.start));

  return {
    laravel: describeRole(laravel, currentMonth),
    dotnet: describeRole(dotnet, currentMonth),
    overall: formatExperienceDuration(Math.max(0, currentMonth - firstMonth)),
  };
}
