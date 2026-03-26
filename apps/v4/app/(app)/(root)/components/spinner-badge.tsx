import { Badge } from "@/examples/radix/ui/badge"
import { Spinner } from "@/examples/radix/ui/spinner"

export function SpinnerBadge() {
  return (
    <div className="flex items-center gap-2">
      <Badge>
        <Spinner />
        同步中
      </Badge>
      <Badge variant="secondary">
        <Spinner />
        更新中
      </Badge>
      <Badge variant="outline">
        <Spinner />
        加载中
      </Badge>
    </div>
  )
}
