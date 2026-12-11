import { type Metadata } from "next"

import { getPageMetadata } from "@/lib/metadata"

import { RtlComponents } from "./components"

export const metadata: Metadata = getPageMetadata({
  title: "从右到左布局示例",
  description: "体验支持从右到左（RTL）布局的组件。",
  path: "/examples/rtl",
})

export function RtlPage() {
  return <RtlComponents />
}

export default RtlPage
