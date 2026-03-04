import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.investtrustam.com";
  const currentDate = new Date();

  const staticPages = [
    { path: "", priority: 1.0, changeFrequency: "weekly" as const },
    { path: "/about", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/solutions", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/approach", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/insights", priority: 0.8, changeFrequency: "weekly" as const },
    { path: "/governance", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/contact", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/consultation", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/legal/privacy", priority: 0.4, changeFrequency: "yearly" as const },
    { path: "/legal/terms", priority: 0.4, changeFrequency: "yearly" as const },
    { path: "/legal/disclaimer", priority: 0.4, changeFrequency: "yearly" as const },
  ];

  const blogPosts = [
    {
      path: "/insights/global-fixed-income-2025",
      date: "2025-02-12",
      priority: 0.7,
    },
    {
      path: "/insights/emerging-market-resilience",
      date: "2025-01-28",
      priority: 0.7,
    },
    {
      path: "/insights/q4-2024-review",
      date: "2025-01-15",
      priority: 0.7,
    },
    {
      path: "/insights/credit-spreads-outlook",
      date: "2024-12-18",
      priority: 0.6,
    },
    {
      path: "/insights/central-bank-policy-2025",
      date: "2024-12-05",
      priority: 0.6,
    },
    {
      path: "/insights/private-credit-institutional",
      date: "2024-11-20",
      priority: 0.6,
    },
  ];

  return [
    ...staticPages.map(({ path, priority, changeFrequency }) => ({
      url: `${baseUrl}${path}`,
      lastModified: currentDate,
      changeFrequency,
      priority,
    })),
    ...blogPosts.map(({ path, date, priority }) => ({
      url: `${baseUrl}${path}`,
      lastModified: new Date(date),
      changeFrequency: "yearly" as const,
      priority,
    })),
  ];
}
