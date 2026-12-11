import { Button } from "@/styles/base-rhea/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/styles/base-rhea/ui/card"
import { Checkbox } from "@/styles/base-rhea/ui/checkbox"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/styles/base-rhea/ui/field"

const NOTIFICATIONS = [
  {
    id: "transactions",
    label: "交易提醒",
    description: "存款、取款和转账通知。",
    defaultChecked: true,
  },
  {
    id: "security",
    label: "安全提醒",
    description: "登录尝试和账户变动通知。",
    defaultChecked: true,
  },
  {
    id: "goals",
    label: "目标进度提醒",
    description: "达到 25%、50%、75% 和 100% 时通知。",
    defaultChecked: false,
  },
  {
    id: "market",
    label: "市场动态",
    description: "每日投资组合摘要和价格提醒。",
    defaultChecked: false,
  },
]

export function NotificationSettings() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>通知设置</CardTitle>
        <CardDescription>选择你想接收的邮件和推送通知。</CardDescription>
      </CardHeader>
      <CardContent>
        <FieldGroup>
          {NOTIFICATIONS.map((n) => (
            <Field key={n.id} orientation="horizontal">
              <Checkbox
                id={`notify-${n.id}`}
                defaultChecked={n.defaultChecked}
              />
              <FieldContent>
                <FieldLabel htmlFor={`notify-${n.id}`}>{n.label}</FieldLabel>
                <FieldDescription>{n.description}</FieldDescription>
              </FieldContent>
            </Field>
          ))}
        </FieldGroup>
      </CardContent>
      <CardFooter>
        <Button className="w-full">保存偏好设置</Button>
      </CardFooter>
    </Card>
  )
}
