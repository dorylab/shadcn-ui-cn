import { type Metadata } from "next"
import Link from "next/link"

import { getPageMetadata } from "@/lib/metadata"
import { Announcement } from "@/components/announcement"
import { BlocksNav } from "@/components/blocks-nav"
import {
  PageActions,
  PageHeader,
  PageHeaderDescription,
  PageHeaderHeading,
} from "@/components/page-header"
import { PageNav } from "@/components/page-nav"
import { Button } from "@/styles/radix-luma/ui/button"

const title = "开箱即用的网页区块"
const description =
  "简洁现代的区块，复制即可使用。兼容所有 React 框架，开源且永久免费。"

export const metadata: Metadata = getPageMetadata({
  title,
  description,
  path: "/blocks",
})

export default function BlocksLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <PageHeader>
        <Announcement />
        <PageHeaderHeading>{title}</PageHeaderHeading>
        <PageHeaderDescription>{description}</PageHeaderDescription>
        <PageActions>
          <Button asChild className="h-[35px]">
            <a href="#blocks">浏览区块</a>
          </Button>
          <Button asChild variant="secondary">
            <Link href="/docs/components">浏览组件</Link>
          </Button>
        </PageActions>
      </PageHeader>
      <PageNav id="blocks">
        <BlocksNav />
        <Button
          asChild
          variant="secondary"
          size="sm"
          className="mr-7 hidden shadow-none lg:flex"
        >
          <Link href="/blocks/sidebar">浏览全部区块</Link>
        </Button>
      </PageNav>
      <div className="container-wrapper flex-1 section-soft md:py-12">
        <div className="container">{children}</div>
      </div>
    </>
  )
}
