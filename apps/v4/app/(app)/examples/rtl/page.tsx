import { type Metadata } from "next"

import { RtlComponents } from "./components"

export const metadata: Metadata = {
  title: "RTL",
  description: "带有从右到左语言支持的 RTL 示例页。",
}

export function RtlPage() {
  return <RtlComponents />
}

export default RtlPage
