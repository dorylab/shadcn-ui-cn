import { type Metadata } from "next"
import Link from "next/link"

import { getPageMetadata } from "@/lib/metadata"
import { Announcement } from "@/components/announcement"
import { ColorsNav } from "@/components/colors-nav"
import {
  PageActions,
  PageHeader,
  PageHeaderDescription,
  PageHeaderHeading,
} from "@/components/page-header"
import { Button } from "@/styles/radix-luma/ui/button"

const title = "多种格式的 Tailwind 调色板"
const description =
  "完整的 Tailwind 调色板，支持 HEX、RGB、HSL、CSS 变量和类名，可直接复制到项目中。"

export const metadata: Metadata = getPageMetadata({
  title,
  description,
  path: "/colors",
})

export default function ColorsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div>
      <PageHeader>
        <Announcement />
        <PageHeaderHeading>{title}</PageHeaderHeading>
        <PageHeaderDescription>{description}</PageHeaderDescription>
        <PageActions>
          <Button asChild className="h-[35px]">
            <a href="#colors">浏览颜色</a>
          </Button>
          <Button asChild variant="secondary">
            <Link href="/docs/theming">查看文档</Link>
          </Button>
        </PageActions>
      </PageHeader>
      <div className="hidden">
        <div className="container-wrapper">
          <div className="container flex items-center justify-between gap-8 py-4">
            <ColorsNav className="flex-1 overflow-hidden [&>a:first-child]:text-primary" />
          </div>
        </div>
      </div>
      <div className="container-wrapper">
        <div className="container py-6">
          <section id="colors" className="scroll-mt-20">
            {children}
          </section>
        </div>
      </div>
    </div>
  )
}
