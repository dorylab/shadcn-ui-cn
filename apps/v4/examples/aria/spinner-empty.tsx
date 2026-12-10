import { Button } from "@/styles/aria-nova/ui/button"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/styles/aria-nova/ui/empty"
import { Spinner } from "@/styles/aria-nova/ui/spinner"

export function SpinnerEmpty() {
  return (
    <Empty className="w-full">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <Spinner />
        </EmptyMedia>
        <EmptyTitle>正在处理您的请求</EmptyTitle>
        <EmptyDescription>
          请稍候，我们正在处理您的请求。请勿刷新页面。
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button variant="outline" size="sm">
          取消
        </Button>
      </EmptyContent>
    </Empty>
  )
}
