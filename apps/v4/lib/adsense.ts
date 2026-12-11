const publisherId = process.env.ADSENSE_PUBLISHER_ID?.trim()
const docsSlotId = process.env.ADSENSE_DOCS_SLOT_ID?.trim()

export const adsensePublisherId =
  publisherId && /^(?:ca-)?pub-\d{16}$/.test(publisherId)
    ? publisherId.replace(/^ca-/, "")
    : undefined

export const adsenseDocsSlotId =
  docsSlotId && /^\d+$/.test(docsSlotId) ? docsSlotId : undefined
