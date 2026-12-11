"use client"

import { useChat } from "@ai-sdk/react"
import {
  ArrowUpIcon,
  GlobeIcon,
  ImageIcon,
  MessageCircleDashedIcon,
  PaperclipIcon,
  PlusIcon,
  RotateCwIcon,
  TelescopeIcon,
} from "lucide-react"

import { createChat, getMessageText } from "@/lib/ai"
import { MessageAnimated } from "@/components/message-animated"
import { Button } from "@/styles/radix-rhea/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/styles/radix-rhea/ui/card"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/styles/radix-rhea/ui/dropdown-menu"
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/styles/radix-rhea/ui/empty"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
} from "@/styles/radix-rhea/ui/input-group"
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@/styles/radix-rhea/ui/message-scroller"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/styles/radix-rhea/ui/tooltip"

const chat = createChat()
  .user(
    "我正在给应用做聊天功能。每次 AI 流式输出回复时，聊天记录都会跳来跳去，有什么办法吗？"
  )
  .sleep(1000)
  .assistant(
    "用 `MessageScroller` 包裹消息列表，并开启 `autoScroll`。当回复逐步生成时，视图会保持在底部，用户就能看到最新内容。\n\n只有用户已经在底部时才会自动滚动。如果用户向上翻看旧消息，组件会保留当前位置。"
  )
  .user(
    "明白了。不过用户发送新消息时，视图还是会突然跳动，感觉像是从头加载了一次对话。"
  )
  .sleep(1000)
  .assistant(
    "可以用 `MessageScrollerItem` 为当前轮对话设置锚点。给这一轮开启 `scrollAnchor`，让它停在视图顶部附近。\n\n锚点上方会露出上一轮对话的一小部分，方便保留上下文。这样回复从一开始就在视图中，滚动也更平稳。"
  )
  .user("如果用户正在往上翻看以前的回答呢？我希望他们能继续读下去。")
  .sleep(1000)
  .assistant(
    "用户往上滚动后，自动滚动会暂停。即使有新内容继续生成，阅读位置也会保留。\n\n有未读内容时，视图底部会显示 `MessageScrollerButton`。点击即可跳到最新消息，并恢复自动滚动。"
  )
  .user("最后一个问题：它支持辅助技术吗？")
  .sleep(1000)
  .assistant(
    '`MessageScrollerContent` 默认设置 `role="log"` 和 `aria-relevant="additions"`，让屏幕阅读器朗读流式输出的新消息。\n\n滚动按钮使用带有屏幕阅读器标签的 `<button>`。当视图已经在底部时，该按钮会退出键盘焦点顺序。'
  )
const initialMessages = chat.get(0)
const transport = chat.transport({ delayMs: 20 })

export function MessageScrollerDemo() {
  const { messages, sendMessage, status, setMessages } = useChat({
    messages: initialMessages,
    transport,
  })
  const nextMessage = chat.next(messages)
  const isBusy = status === "submitted" || status === "streaming"

  return (
    <MessageScrollerProvider>
      <div className="relative flex flex-col gap-4">
        <Card className="mx-auto h-140 w-full max-w-sm gap-0">
          <CardHeader className="gap-1 border-b">
            <CardTitle>新对话</CardTitle>
            <CardDescription>今天有什么可以帮你？</CardDescription>
            <CardAction>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="outline"
                    size="icon"
                    aria-label="重置对话"
                    onClick={() => setMessages(initialMessages)}
                    disabled={isBusy}
                  >
                    <RotateCwIcon />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>重置</p>
                </TooltipContent>
              </Tooltip>
            </CardAction>
          </CardHeader>
          <CardContent className="flex-1 overflow-hidden p-0">
            {messages.length === 0 ? (
              <Empty className="h-full">
                <EmptyHeader>
                  <EmptyMedia variant="icon">
                    <MessageCircleDashedIcon />
                  </EmptyMedia>
                  <EmptyTitle>早上好，shadcn！</EmptyTitle>
                  <EmptyDescription>
                    今天想做些什么？点击发送开始对话。
                  </EmptyDescription>
                </EmptyHeader>
              </Empty>
            ) : (
              <MessageScroller>
                <MessageScrollerViewport>
                  <MessageScrollerContent
                    aria-busy={isBusy}
                    className="p-(--card-spacing)"
                  >
                    {messages.map((message) => (
                      <MessageAnimated
                        key={message.id}
                        message={message}
                        scrollAnchor={message.role === "user"}
                      />
                    ))}
                  </MessageScrollerContent>
                </MessageScrollerViewport>
                <MessageScrollerButton aria-label="滚动到最新消息" />
              </MessageScroller>
            )}
          </CardContent>
          <CardFooter className="flex-col gap-2">
            <form
              onSubmit={(e) => {
                e.preventDefault()
                if (!nextMessage || isBusy) {
                  return
                }
                void sendMessage(nextMessage)
              }}
              className="w-full"
            >
              <InputGroup>
                <div className="h-14 w-full px-3 py-2.5">
                  <span
                    className="line-clamp-2 opacity-60 data-[status=ready]:opacity-100"
                    data-status={status}
                  >
                    {nextMessage ? (
                      getMessageText(nextMessage)
                    ) : (
                      <span className="text-muted-foreground">
                        示例消息已发送完毕。请重置对话。
                      </span>
                    )}
                  </span>
                </div>
                <InputGroupAddon align="block-end" className="pt-1">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <InputGroupButton
                        aria-label="添加文件"
                        type="button"
                        size="icon-sm"
                        variant="outline"
                      >
                        <PlusIcon />
                      </InputGroupButton>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent
                      align="start"
                      side="top"
                      className="w-44"
                    >
                      <DropdownMenuItem>
                        <PaperclipIcon />
                        添加图片和文件
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem>
                        <ImageIcon />
                        生成图片
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <TelescopeIcon />
                        深度研究
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <GlobeIcon />
                        网页搜索
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                  <InputGroupButton
                    type="submit"
                    variant="default"
                    size="icon-sm"
                    disabled={!nextMessage || isBusy}
                    className="ml-auto"
                  >
                    <ArrowUpIcon />
                    <span className="sr-only">发送</span>
                  </InputGroupButton>
                </InputGroupAddon>
              </InputGroup>
            </form>
          </CardFooter>
        </Card>
        <div className="px-0.5 text-center text-xs text-muted-foreground">
          这是只读演示。点击发送可查看示例消息。
        </div>
      </div>
    </MessageScrollerProvider>
  )
}
