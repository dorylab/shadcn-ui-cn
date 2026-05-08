import { Button } from "@/examples/base/ui/button"

import { cn } from "@/lib/utils"

export function OpenInV0Cta({ className }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "group relative flex flex-col gap-2 rounded-lg bg-surface p-6 text-sm text-surface-foreground",
        className
      )}
    >
      <div className="text-base leading-tight font-semibold text-balance group-hover:underline">
        用 Dory 探索你的数据
      </div>
      <div className="text-muted-foreground">
        AI 驱动的 SQL 工作台，连接 Postgres / MySQL 等数据库，快速查询与分析数据。
      </div>
      <div className="text-muted-foreground">
        用 AI 快速得到答案，开源且免费。
      </div>
      <Button variant="outline" size="sm" className="mt-2 w-fit">
        立即打开
      </Button>
      <a
        href="https://www.getdory.dev?utm_source=shadcnuicn&utm_medium=referral&utm_campaign=shadcn_ui_cn"
        target="_blank"
        rel="noreferrer"
        className="absolute inset-0"
      >
        <span className="sr-only">用 Dory 探索你的数据</span>
      </a>
    </div>
  )
}

