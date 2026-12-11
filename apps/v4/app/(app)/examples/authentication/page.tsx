import { type Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { cn } from "cn"

import { getPageMetadata } from "@/lib/metadata"
import { buttonVariants } from "@/registry/new-york-v4/ui/button"
import { FieldDescription } from "@/registry/new-york-v4/ui/field"
import { UserAuthForm } from "@/app/(app)/examples/authentication/components/user-auth-form"

export const metadata: Metadata = getPageMetadata({
  title: "身份验证示例",
  description: "使用 shadcn/ui 组件构建的身份验证表单。",
  path: "/examples/authentication",
})

export default function AuthenticationPage() {
  return (
    <>
      <div className="md:hidden">
        <Image
          src="/examples/authentication-light.png"
          width={1280}
          height={843}
          alt="Authentication"
          className="block dark:hidden"
          priority
        />
        <Image
          src="/examples/authentication-dark.png"
          width={1280}
          height={843}
          alt="Authentication"
          className="hidden dark:block"
          priority
        />
      </div>
      <div className="relative container hidden flex-1 shrink-0 items-center justify-center md:grid lg:max-w-none lg:grid-cols-2 lg:px-0">
        <Link
          href="/examples/authentication"
          className={cn(
            buttonVariants({ variant: "ghost" }),
            "absolute top-4 right-4 md:top-8 md:right-8"
          )}
        >
          登录
        </Link>
        <div className="relative hidden h-full flex-col p-10 text-primary lg:flex dark:border-r">
          <div className="absolute inset-0 bg-primary/5" />
          <div className="relative z-20 flex items-center text-lg font-medium">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="mr-2 h-6 w-6"
            >
              <path d="M15 6v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3" />
            </svg>
            Acme Inc
          </div>
          <div className="relative z-20 mt-auto">
            <blockquote className="leading-normal text-balance">
              &ldquo;这个库为我节省了无数小时的工作时间，并帮助我比以往更快地向客户交付出色的设计。&rdquo;
              - Sofia Davis
            </blockquote>
          </div>
        </div>
        <div className="flex items-center justify-center lg:h-[1000px] lg:p-8">
          <div className="mx-auto flex w-full flex-col justify-center gap-6 sm:w-[350px]">
            <div className="flex flex-col gap-2 text-center">
              <h1 className="text-2xl font-semibold tracking-tight">
                创建账户
              </h1>
              <p className="text-sm text-muted-foreground">
                在下方输入你的邮箱以创建账户
              </p>
            </div>
            <UserAuthForm />
            <FieldDescription className="px-6 text-center">
              点击继续即表示你同意我们的 <Link href="/terms">服务条款</Link> 和{" "}
              <Link href="/privacy">隐私政策</Link>。
            </FieldDescription>
          </div>
        </div>
      </div>
    </>
  )
}
