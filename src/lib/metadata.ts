import type { Metadata } from "next";
import { profile } from "@/data/profile";

const portfolioImage = {
  url: "/og-image.jpg",
  width: 1376,
  height: 768,
  alt: `${profile.name} portfolio preview`,
};

interface PageMetadata {
  path: string;
  title?: string;
  description?: string;
  image?: { url: string; alt: string; width?: number; height?: number };
}

export function createPageMetadata({
  path,
  title,
  description = profile.siteDescription,
  image = portfolioImage,
}: PageMetadata): Metadata {
  const socialTitle = title ? `${title} | ${profile.name}` : profile.siteTitle;

  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: profile.name,
      url: path,
      title: socialTitle,
      description,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [{ url: image.url, alt: image.alt }],
    },
  };
}

export const notFoundMetadata: Metadata = { title: "Page Not Found" };
