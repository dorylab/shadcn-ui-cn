import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/styles/base-rhea/ui/card"
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemFooter,
  ItemGroup,
} from "@/styles/base-rhea/ui/item"
import { Progress } from "@/styles/base-rhea/ui/progress"

export function SavingsTargets() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>储蓄目标</CardTitle>
        <CardDescription>
          查看 2024 年进行中的储蓄目标，跟踪各项目标的完成进度。
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ItemGroup className="gap-3">
          <Item
            role="listitem"
            variant="muted"
            className="flex-col items-stretch"
          >
            <ItemContent className="gap-3">
              <ItemDescription className="cn-font-heading text-xs font-medium tracking-wider text-muted-foreground uppercase">
                退休储蓄
              </ItemDescription>
              <span className="text-3xl font-semibold tabular-nums">
                $420,000
              </span>
              <Progress value={65} aria-label="退休储蓄进度" />
            </ItemContent>
            <ItemFooter>
              <span className="text-sm text-muted-foreground">已完成 65%</span>
              <span className="text-sm font-medium tabular-nums">$273,000</span>
            </ItemFooter>
          </Item>
          <Item
            role="listitem"
            variant="muted"
            className="flex-col items-stretch"
          >
            <ItemContent className="gap-3">
              <ItemDescription className="cn-font-heading text-xs font-medium tracking-wider text-muted-foreground uppercase">
                购房储蓄
              </ItemDescription>
              <span className="text-3xl font-semibold tabular-nums">
                $85,000
              </span>
              <Progress value={32} aria-label="购房储蓄进度" />
            </ItemContent>
            <ItemFooter>
              <span className="text-sm text-muted-foreground">已完成 32%</span>
              <span className="text-sm font-medium tabular-nums">$27,200</span>
            </ItemFooter>
          </Item>
        </ItemGroup>
      </CardContent>
      <CardFooter>
        <CardDescription className="text-center">
          你还未达成今年的储蓄目标。
        </CardDescription>
      </CardFooter>
    </Card>
  )
}
