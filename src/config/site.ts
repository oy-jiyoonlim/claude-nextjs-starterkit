export const siteConfig = {
  name: "Next.js Starterkit",
  description: "빠른 앱 개발을 위한 Next.js v15 스타터킷",
  url: "https://example.com",
  author: {
    name: "Developer",
    url: "https://github.com",
  },
} as const

export type SiteConfig = typeof siteConfig
