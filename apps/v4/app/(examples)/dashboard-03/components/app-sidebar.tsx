"use client"

import * as React from "react"
import {
  ChartLineIcon,
  FileIcon,
  HomeIcon,
  LifeBuoy,
  Send,
  Settings2Icon,
  ShoppingBagIcon,
  ShoppingCartIcon,
  UserIcon,
} from "lucide-react"

import { Sidebar, SidebarContent } from "@/registry/new-york-v4/ui/sidebar"
import { NavMain } from "@/app/(examples)/dashboard-03/components/nav-main"
import { NavSecondary } from "@/app/(examples)/dashboard-03/components/nav-secondary"

const data = {
  navMain: [
    {
      title: "仪表盘",
      url: "/dashboard",
      icon: HomeIcon,
    },
    {
      title: "分析",
      url: "/dashboard/analytics",
      icon: ChartLineIcon,
    },
    {
      title: "订单",
      url: "/dashboard/orders",
      icon: ShoppingBagIcon,
    },
    {
      title: "商品",
      url: "/dashboard/products",
      icon: ShoppingCartIcon,
    },
    {
      title: "发票",
      url: "/dashboard/invoices",
      icon: FileIcon,
    },
    {
      title: "客户",
      url: "/dashboard/customers",
      icon: UserIcon,
    },
    {
      title: "设置",
      url: "/dashboard/settings",
      icon: Settings2Icon,
    },
  ],
  navSecondary: [
    {
      title: "支持",
      url: "#",
      icon: LifeBuoy,
    },
    {
      title: "反馈",
      url: "#",
      icon: Send,
    },
  ],
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar
      className="top-(--header-height) h-[calc(100svh-var(--header-height))]!"
      {...props}
    >
      <SidebarContent>
        <NavMain items={data.navMain} />
        <NavSecondary items={data.navSecondary} className="mt-auto" />
      </SidebarContent>
    </Sidebar>
  )
}
