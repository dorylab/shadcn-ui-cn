const MENU_ACCENT_LABELS = {
  subtle: "柔和",
  bold: "醒目",
} as const

const MENU_COLOR_LABELS = {
  default: "默认 / 实色",
  inverted: "反色 / 实色",
  "default-translucent": "默认 / 半透明",
  "inverted-translucent": "反色 / 半透明",
} as const

const RADIUS_LABELS = {
  default: "默认",
  none: "无",
  small: "小",
  medium: "中",
  large: "大",
} as const

const BASE_COLOR_LABELS = {
  neutral: "中性色",
  stone: "石色",
  zinc: "锌灰",
  mauve: "木槿紫",
  olive: "橄榄绿",
  mist: "薄雾蓝",
  taupe: "灰褐色",
} as const

const ICON_LIBRARY_LABELS = {
  lucide: "Lucide",
  tabler: "Tabler Icons",
  hugeicons: "HugeIcons",
  phosphor: "Phosphor Icons",
  remixicon: "Remix Icon",
} as const

const FONT_GROUP_LABELS = {
  sans: "无衬线",
  serif: "衬线",
  mono: "等宽",
  display: "展示",
  handwriting: "手写",
} as const

const ITEM_GROUP_LABELS = {
  "registry:block": "组件区块",
  "registry:example": "示例组件",
} as const

export function getMenuAccentLabel(value?: string) {
  if (!value) {
    return value
  }

  return MENU_ACCENT_LABELS[value as keyof typeof MENU_ACCENT_LABELS] ?? value
}

export function getMenuColorLabel(value?: string) {
  if (!value) {
    return value
  }

  return MENU_COLOR_LABELS[value as keyof typeof MENU_COLOR_LABELS] ?? value
}

export function getRadiusLabel(value?: string) {
  if (!value) {
    return value
  }

  return RADIUS_LABELS[value as keyof typeof RADIUS_LABELS] ?? value
}

export function getBaseColorLabel(value?: string) {
  if (!value) {
    return value
  }

  return BASE_COLOR_LABELS[value as keyof typeof BASE_COLOR_LABELS] ?? value
}

export function getIconLibraryLabel(value?: string) {
  if (!value) {
    return value
  }

  return ICON_LIBRARY_LABELS[value as keyof typeof ICON_LIBRARY_LABELS] ?? value
}

export function getFontGroupLabel(value: string) {
  return FONT_GROUP_LABELS[value as keyof typeof FONT_GROUP_LABELS] ?? value
}

export function getItemGroupLabel(value: string) {
  return ITEM_GROUP_LABELS[value as keyof typeof ITEM_GROUP_LABELS] ?? value
}
