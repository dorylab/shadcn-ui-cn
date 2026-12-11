import type { Metadata } from "next"

import { siteConfig } from "@/lib/config"

export function getPageMetadata({
  title,
  description,
  path,
  type = "website",
}: {
  title: string
  description: string
  path?: string
  type?: "website" | "article"
}): Metadata {
  const image = {
    url: `/og?${new URLSearchParams({ title, description })}`,
    width: 1200,
    height: 628,
    alt: title,
  }

  return {
    title,
    description,
    openGraph: {
      type,
      title,
      description,
      url: path,
      locale: siteConfig.language.replace("-", "_"),
      siteName: siteConfig.name,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
      creator: "@shadcn",
    },
  }
}
