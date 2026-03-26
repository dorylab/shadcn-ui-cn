/** @type {import("next-sitemap").IConfig} */
const siteUrl = process.env.NEXT_PUBLIC_APP_URL || "https://www.shadcn.com.cn"

module.exports = {
  siteUrl,
  generateRobotsTxt: true,
  sitemapSize: 5000,
  exclude: ["/sink*", "/llm*", "/api*"],
  robotsTxtOptions: {
    policies: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/sink", "/llm", "/api"],
      },
    ],
  },
}
