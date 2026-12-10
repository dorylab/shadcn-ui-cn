import { createFromSource } from "fumadocs-core/search/server"

import { source } from "@/lib/source"

const segmenter = new Intl.Segmenter("zh-CN", { granularity: "word" })

export const { GET } = createFromSource(source, {
  tokenizer: {
    language: "english",
    normalizationCache: new Map(),
    tokenize(text) {
      const words = Array.from(
        segmenter.segment(text.normalize("NFKC").toLowerCase())
      )
      return Array.from(
        new Set(
          words.filter((word) => word.isWordLike).map((word) => word.segment)
        )
      )
    },
  },
})
