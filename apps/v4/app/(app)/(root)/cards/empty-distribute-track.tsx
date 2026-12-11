import { Add01Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"

import { Button } from "@/styles/base-rhea/ui/button"
import { Card, CardContent } from "@/styles/base-rhea/ui/card"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/styles/base-rhea/ui/empty"

export function EmptyDistributeTrack() {
  return (
    <Card>
      <CardContent>
        <Empty className="p-4">
          <EmptyMedia variant="icon">
            <HugeiconsIcon icon={Add01Icon} strokeWidth={2} />
          </EmptyMedia>
          <EmptyHeader>
            <EmptyTitle>发行曲目</EmptyTitle>
            <EmptyDescription>
              上传首支曲目的母带，让听众在 Spotify、Apple Music
              等平台发现你的音乐。
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button>创建发行</Button>
          </EmptyContent>
        </Empty>
      </CardContent>
    </Card>
  )
}
