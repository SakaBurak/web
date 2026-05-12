/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://kalesec.com",
  generateRobotsTxt: true,
  generateIndexSitemap: false,
  alternateRefs: [
    { href: (process.env.NEXT_PUBLIC_SITE_URL || "https://kalesec.com") + "/tr", hreflang: "tr" },
    { href: (process.env.NEXT_PUBLIC_SITE_URL || "https://kalesec.com") + "/en", hreflang: "en" },
  ],
  exclude: ["/api/*"],
  robotsTxtOptions: {
    policies: [{ userAgent: "*", allow: "/", disallow: ["/api/", "/admin/"] }],
  },
};
