import type { MetadataRoute } from "next";

import { getAllArticles } from "@/lib/content/articles";
import { getAllProjects } from "@/lib/content/projects";
import { siteConfig } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [projects, articles] = await Promise.all([
    getAllProjects(),
    getAllArticles(),
  ]);

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: siteConfig.url,
      lastModified: new Date(),
    },
    {
      url: `${siteConfig.url}/about`,
      lastModified: new Date(),
    },
    {
      url: `${siteConfig.url}/projects`,
      lastModified: new Date(),
    },
    {
      url: `${siteConfig.url}/articles`,
      lastModified: new Date(),
    },
  ];

  const projectRoutes = projects.map((project) => ({
    url: `${siteConfig.url}/projects/${project.slug}`,
    lastModified: new Date(project.date),
  }));

  const articleRoutes = articles.map((article) => ({
    url: `${siteConfig.url}/articles/${article.slug}`,
    lastModified: new Date(article.date),
  }));

  return [...staticRoutes, ...projectRoutes, ...articleRoutes];
}
