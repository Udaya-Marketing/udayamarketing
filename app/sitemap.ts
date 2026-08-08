import { MetadataRoute } from "next";
import { services } from "@/data/services";
import { caseStudies } from "@/data/caseStudies";
import { blogPosts } from "@/data/blogPosts";
import { generateLocalSEOCombinations } from "@/data/localSeo";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://udayamarketing.com";

  // 1. Static base pages
  const staticPages = [
    "",
    "/about",
    "/services",
    "/work",
    "/portfolio",
    "/case-studies",
    "/insights",
    "/careers",
    "/contact",
    "/faq",
    "/privacy",
    "/terms",
    "/digital-marketing-agency-chennai",
    "/digital-marketing-agency-namakkal",
    "/digital-marketing-agency-karur",
    "/digital-marketing-agency-mohanur"
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: route === "" ? 1.0 : 0.8
  }));

  // 2. Service detail pages
  const servicePages = services.map((service) => ({
    url: `${baseUrl}/services/${service.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7
  }));

  // 3. Case study pages
  const caseStudyPages = caseStudies.map((study) => ({
    url: `${baseUrl}/case-studies/${study.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.6
  }));

  // 4. Work project pages (duplicate paths that mirror case studies)
  const workPages = caseStudies.map((study) => ({
    url: `${baseUrl}/work/${study.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.6
  }));

  // 5. Blog post pages
  const blogPages = blogPosts.map((post) => ({
    url: `${baseUrl}/insights/${post.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.6
  }));

  // 6. Dynamic Local SEO Pages
  const combinations = generateLocalSEOCombinations();
  const localSEOPages = combinations.map((comb) => ({
    url: `${baseUrl}/${comb.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.5
  }));

  return [
    ...staticPages,
    ...servicePages,
    ...caseStudyPages,
    ...workPages,
    ...blogPages,
    ...localSEOPages
  ];
}
