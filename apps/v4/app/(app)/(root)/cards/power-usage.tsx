import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/styles/base-rhea/ui/card"
import { Separator } from "@/styles/base-rhea/ui/separator"

const chartData = [
  { hour: "06:00", usage: 1.2 },
  { hour: "08:00", usage: 2.8 },
  { hour: "10:00", usage: 3.1 },
  { hour: "12:00", usage: 2.4 },
  { hour: "14:00", usage: 3.4 },
  { hour: "16:00", usage: 2.9 },
  { hour: "18:00", usage: 3.8 },
  { hour: "20:00", usage: 3.2 },
]

export function PowerUsage() {
  const maxUsage = Math.max(...chartData.map((item) => item.usage))

  return (
    <Card>
      <CardHeader>
        <CardTitle>用电情况</CardTitle>
        <CardDescription>全屋用电</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <div
          className="flex h-[140px] w-full items-end gap-2"
          role="img"
          aria-label="分时用电功率"
        >
          {chartData.map((item) => (
            <div
              key={item.hour}
              className="flex h-full flex-1 flex-col justify-end gap-1.5"
            >
              <div
                className="min-h-2 rounded-t bg-chart-2"
                style={{ height: `${(item.usage / maxUsage) * 100}%` }}
              />
              <span className="text-center text-xs text-muted-foreground">
                {item.hour}
              </span>
            </div>
          ))}
        </div>
        <Separator />
        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col gap-0.5">
            <span className="text-sm text-muted-foreground">当前用电功率</span>
            <span className="text-lg font-semibold tabular-nums">3.4 kW</span>
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="text-sm text-muted-foreground">
              太阳能发电功率
            </span>
            <span className="text-lg font-semibold tabular-nums">+1.2 kW</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
