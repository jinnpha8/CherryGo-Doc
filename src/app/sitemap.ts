import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

const routes = ["", "/services", "/pricing", "/portfolio", "/team", "/how-it-works", "/payment", "/faq", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((r) => ({
    url: `${siteConfig.url}${r}`,
    changeFrequency: "weekly",
    priority: r === "" ? 1 : r === "/services" ? 0.9 : 0.7,
  }));
}
