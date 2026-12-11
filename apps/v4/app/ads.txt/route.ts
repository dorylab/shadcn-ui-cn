import { adsensePublisherId } from "@/lib/adsense"

export const dynamic = "force-static"

export function GET() {
  if (!adsensePublisherId) {
    return new Response(null, { status: 404 })
  }

  return new Response(
    `google.com, ${adsensePublisherId}, DIRECT, f08c47fec0942fa0\n`,
    {
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    }
  )
}
