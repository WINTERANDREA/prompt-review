import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
  const lastmod = new Date().toISOString();
  const routes = [
    "", "how-it-works", "agencies", "clients", "pricing", "security", "faq", "contact", "ai/llm-readme"
  ];
  return routes.map((r) => ({
    url: `https://promptreviewroom.example.com/${r}`,
    lastModified: lastmod,
    changeFrequency: "weekly",
    priority: r === "" ? 1 : 0.7
  }));
}
