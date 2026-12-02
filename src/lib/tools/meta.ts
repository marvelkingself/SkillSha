import type { Metadata } from "next";
import { toolUrl } from "@/data/skillsha-tools";

/** Shared metadata for /tool/* pages: exact title, self-canonical, OG + Twitter. */
export function toolMetadata(slug: string, title: string, description: string, alt: string): Metadata {
  const url = toolUrl(slug);
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    robots: { index: true, follow: true },
    openGraph: { type: "website", siteName: "SkillSha", title, description, url, locale: "en_IN", images: [{ url: "https://skillsha.com/files/logo-icon.png", alt }] },
    twitter: { card: "summary_large_image", title, description, images: ["https://skillsha.com/files/logo-icon.png"] },
  };
}
