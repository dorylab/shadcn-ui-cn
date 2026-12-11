import { type Metadata } from "next"
import Link from "next/link"

import { siteConfig } from "@/lib/config"
import { getPageMetadata } from "@/lib/metadata"
import { Announcement } from "@/components/announcement"
import {
  PageActions,
  PageHeader,
  PageHeaderDescription,
  PageHeaderHeading,
} from "@/components/page-header"
import { Button } from "@/styles/radix-luma/ui/button"

import { CardsDemo } from "./cards"

const titleParts = ["为你的设计系统", "打下基础"]
const metadataTitle = `${siteConfig.name} - ${titleParts.join("")}`
const description = siteConfig.description

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${siteConfig.url}/#website`,
  url: siteConfig.url,
  name: siteConfig.name,
  alternateName: ["shadcn", "ui.shadcn.com"],
  description: siteConfig.description,
  inLanguage: siteConfig.language,
  sameAs: [siteConfig.links.github, siteConfig.links.twitter],
}

export const dynamic = "force-static"
export const revalidate = false

export const metadata: Metadata = {
  ...getPageMetadata({ title: metadataTitle, description, path: "/" }),
  title: {
    absolute: metadataTitle,
  },
  alternates: {
    canonical: "/",
    types: {
      "application/rss+xml": "/rss.xml",
    },
  },
}

export default function IndexPage() {
  return (
    <div className="flex flex-1 flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(websiteJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <PageHeader className="md:**:[.container]:pb-8 lg:**:[.container]:pb-12">
        <Announcement />
        <PageHeaderHeading className="max-w-4xl">
          {titleParts.map((part) => (
            <span key={part} className="inline-block">
              {part}
            </span>
          ))}
        </PageHeaderHeading>
        <PageHeaderDescription>{description}</PageHeaderDescription>
        <PageActions>
          <Button asChild className="h-[35px]">
            <Link href="/docs/installation">快速开始</Link>
          </Button>
          <Button asChild variant="secondary">
            <Link href="/docs/components">浏览组件</Link>
          </Button>
        </PageActions>
      </PageHeader>
      <div className="container-wrapper flex-1 p-0">
        <div className="container overflow-hidden px-0 lg:max-w-none">
          <CardsDemo />
        </div>
      </div>
    </div>
  )
}
