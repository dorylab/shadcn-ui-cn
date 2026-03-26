"use client"

import * as React from "react"
import {
  AudioWaveform,
  BookOpen,
  Bot,
  Command,
  Frame,
  GalleryVerticalEnd,
  Map,
  PieChart,
  Settings2,
  SquareTerminal,
} from "lucide-react"

import { NavMain } from "@/registry/new-york-v4/blocks/sidebar-07/components/nav-main"
import { NavProjects } from "@/registry/new-york-v4/blocks/sidebar-07/components/nav-projects"
import { NavUser } from "@/registry/new-york-v4/blocks/sidebar-07/components/nav-user"
import { TeamSwitcher } from "@/registry/new-york-v4/blocks/sidebar-07/components/team-switcher"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/registry/new-york-v4/ui/sidebar"

// This is sample data.
const data = {
  user: {
    name: "shadcn",
    email: "m@example.com",
    avatar: "/avatars/shadcn.jpg",
  },
  teams: [
    {
      name: "示例公司",
      logo: GalleryVerticalEnd,
      plan: "企业版",
    },
    {
      name: "示例集团",
      logo: AudioWaveform,
      plan: "初创版",
    },
    {
      name: "虚构公司",
      logo: Command,
      plan: "免费版",
    },
  ],
  navMain: [
    {
      title: "演示区",
      url: "#",
      icon: SquareTerminal,
      isActive: true,
      items: [
        {
          title: "历史",
          url: "#",
        },
        {
          title: "已加星标",
          url: "#",
        },
        {
          title: "设置",
          url: "#",
        },
      ],
    },
    {
      title: "模型",
      url: "#",
      icon: Bot,
      items: [
        {
          title: "Genesis",
          url: "#",
        },
        {
          title: "探索器",
          url: "#",
        },
        {
          title: "量子",
          url: "#",
        },
      ],
    },
    {
      title: "文档",
      url: "#",
      icon: BookOpen,
      items: [
        {
          title: "简介",
          url: "#",
        },
        {
          title: "开始使用",
          url: "#",
        },
        {
          title: "教程",
          url: "#",
        },
        {
          title: "更新日志",
          url: "#",
        },
      ],
    },
    {
      title: "设置",
      url: "#",
      icon: Settings2,
      items: [
        {
          title: "常规",
          url: "#",
        },
        {
          title: "团队",
          url: "#",
        },
        {
          title: "账单",
          url: "#",
        },
        {
          title: "限制",
          url: "#",
        },
      ],
    },
  ],
  projects: [
    {
      name: "设计工程",
      url: "#",
      icon: Frame,
    },
    {
      name: "销售与营销",
      url: "#",
      icon: PieChart,
    },
    {
      name: "旅行",
      url: "#",
      icon: Map,
    },
  ],
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <TeamSwitcher teams={data.teams} />
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
        <NavProjects projects={data.projects} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}
