import { type Metadata } from "next"
import Link from "next/link"

import { getPageMetadata } from "@/lib/metadata"
import {
  PageActions,
  PageHeader,
  PageHeaderDescription,
  PageHeaderHeading,
} from "@/components/page-header"
import { Button } from "@/styles/radix-sera/ui/button"

import { AudienceAnalytics } from "./audience-analytics"
import { LazyPreview } from "./components/lazy-preview"

import "./style.css"

import { ArrowRightIcon } from "lucide-react"

import { ImagePreview } from "./components/image-preview"

const title = "认识 Sera"
const description =
  "Sera 从印刷设计中汲取灵感，以简洁的编辑式排版、带下划线的控件和大写标题为特色。"

export const metadata: Metadata = getPageMetadata({
  title,
  description,
  path: "/sera",
})

export default function SeraPage() {
  return (
    <>
      <PageHeader>
        <PageHeaderHeading className="font-(family-name:--font-playfair-display) text-[2.875rem] tracking-tight!">
          {title}
        </PageHeaderHeading>
        <PageHeaderDescription className="max-w-2xl text-pretty md:text-balance">
          {description}
        </PageHeaderDescription>
        <PageActions className="**:[.container]:justify-start">
          <Button asChild size="sm">
            <Link href="/create?preset=b4xFeBLg4O">
              在 shadcn/create 中打开
              <ArrowRightIcon data-icon="inline-end" />
            </Link>
          </Button>
        </PageActions>
      </PageHeader>
      <ImagePreview />
      <div className="container-wrapper hidden flex-1 flex-col section-soft px-0 md:flex md:px-2 md:py-12">
        <div className="container flex flex-1 flex-col gap-10 px-0 3xl:max-w-[2000px] md:px-6">
          <AudienceAnalytics />
          <LazyPreview name="articleDirectory" />
          <LazyPreview name="emptyState" />
          <LazyPreview name="editArticle" />
          <LazyPreview name="mediaLibrary" />
          <LazyPreview name="mediaLibraryTable" />
        </div>
      </div>
      {/* <ThemeSwitcher /> */}
    </>
  )
}
