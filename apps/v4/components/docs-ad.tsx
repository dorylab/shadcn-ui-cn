"use client"

import * as React from "react"
import Script from "next/script"

declare global {
  interface Window {
    adsbygoogle?: Record<string, never>[]
  }
}

export function DocsAd({
  clientId,
  slotId,
}: {
  clientId: string
  slotId: string
}) {
  const slot = React.useRef<HTMLModElement>(null)
  const requested = React.useRef(false)

  function requestAd() {
    if (requested.current || !slot.current?.isConnected) {
      return
    }

    requested.current = true
    const ads = (window.adsbygoogle ??= [])
    ads.push({})
  }

  return (
    <div data-slot="docs-ad" className="my-6 w-full">
      <ins
        ref={slot}
        className="adsbygoogle block min-h-[250px] w-full"
        data-ad-client={clientId}
        data-ad-slot={slotId}
        data-ad-format="auto"
        data-full-width-responsive="false"
      />
      <Script
        id="google-adsense"
        src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${clientId}`}
        strategy="lazyOnload"
        crossOrigin="anonymous"
        onReady={requestAd}
        onLoad={requestAd}
      />
    </div>
  )
}
