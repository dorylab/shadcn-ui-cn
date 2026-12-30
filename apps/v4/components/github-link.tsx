import * as React from "react"
import Link from "next/link"

import { Icons } from "@/components/icons"
import { Button } from "@/registry/new-york-v4/ui/button"
import { Skeleton } from "@/registry/new-york-v4/ui/skeleton"

const repository = "shadcn-ui/ui"

export function GitHubLink() {
  return (
    <Button asChild size="sm" variant="ghost" className="h-8 shadow-none">
      <Link
        href={`https://github.com/${repository}`}
        target="_blank"
        rel="noreferrer"
      >
        <Icons.gitHub />
        <React.Suspense fallback={<Skeleton className="h-4 w-[42px]" />}>
          <StarsCount />
        </React.Suspense>
      </Link>
    </Button>
  )
}

export async function StarsCount() {
  const data = await fetch(`https://api.github.com/repos/${repository}`, {
    next: { revalidate: 86400 },
  }).catch(() => null)
  if (!data?.ok) {
    return null
  }
  const json = await data.json().catch(() => null)
  if (typeof json?.stargazers_count !== "number") {
    return null
  }

  const formattedCount =
    json.stargazers_count >= 1000
      ? `${Math.round(json.stargazers_count / 1000)}k`
      : json.stargazers_count.toLocaleString()

  return (
    <span className="w-fit text-xs text-muted-foreground tabular-nums">
      {formattedCount}
    </span>
  )
}
