import { type Metadata } from "next"
import Link from "next/link"

import { getPageMetadata } from "@/lib/metadata"
import { Announcement } from "@/components/announcement"
import { ChartsNav } from "@/components/charts-nav"
import {
  PageActions,
  PageHeader,
  PageHeaderDescription,
  PageHeaderHeading,
} from "@/components/page-header"
import { PageNav } from "@/components/page-nav"
import { ThemeSelector } from "@/components/theme-selector"
import { Button } from "@/styles/radix-luma/ui/button"

const title = "精美的图表组件"
const description =
  "基于 Recharts 的即用型图表组件，涵盖基础图表和丰富的数据可视化，可直接复制到你的应用中。"

export const metadata: Metadata = getPageMetadata({ title, description })

export default function ChartsLayout({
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
            <a href="#charts">浏览图表</a>
          </Button>
          <Button asChild variant="secondary">
            <Link href="/docs/components/chart">查看文档</Link>
          </Button>
        </PageActions>
      </PageHeader>
      <PageNav id="charts">
        <ChartsNav />
      </PageNav>
      <div className="container-wrapper flex-1">
        <div className="container pb-6">
          <section className="theme-container">{children}</section>
        </div>
      </div>
    </>
  )
}
