import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";
import { blogPosts } from "@/data/blog";
import { projects } from "@/data/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;

  const staticRoutes: MetadataRoute.Sitemap = [
    "/",
    "/about",
    "/services",
    "/services/ai-receptionist-plumbing-heating",
    "/services/gohighlevel-crm-automation",
    "/work",
    "/portfolio",
    "/case-studies",
    "/testimonials",
    "/blog",
    "/blog/what-is-gohighlevel",
    "/privacy",
    "/blog/gohighlevel-stop-follow-ups",
    "/contact",
  ].map((p) => ({
    url: `${base}${p}`,
    changeFrequency: "monthly",
    priority: p === "/" ? 1 : 0.8,
  }));

  const blogRoutes: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: `${base}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const portfolioRoutes: MetadataRoute.Sitemap = projects.map((project) => ({
    url: `${base}/portfolio/${project.slug}`,
  }));

  return [...staticRoutes, ...blogRoutes, ...portfolioRoutes];
}
