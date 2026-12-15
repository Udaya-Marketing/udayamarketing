import { MetadataRoute } from "next";
import { services } from "@/data/services";
import { caseStudies } from "@/data/caseStudies";
import { projects } from "@/data/projects";
import { blogPosts } from "@/data/blogPosts";
import { generateLocalSEOCombinations, areasList } from "@/data/localSeo";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://udayamarketing.com";

  // 1. Static base pages
  const staticPages = [
    "",
    "/about",
    "/services",
    "/work",
    "/case-studies",
    "/insights",
    "/careers",
    "/contact",
    "/faq",
    "/privacy",
    "/terms"
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: route === "" ? 1.0 : 0.8
  }));

  // 1.5 Dynamic Location Portal pages (All 21 areas!)
  const locationPortalPages = areasList.map((area) => ({
    url: `${baseUrl}/digital-marketing-agency-${area.key}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7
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
  const workPages = projects.map((project) => ({
    url: `${baseUrl}/work/${project.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.6
  }));

  // 5. Blog post pages
  const blogPages = blogPosts.map((post) => ({
    url: `${baseUrl}/insights/${post.slug}`,
    lastModified: new Date(post.datePublished || post.date),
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

  const entries = [
    ...staticPages,
    ...locationPortalPages,
    ...servicePages,
    ...caseStudyPages,
    ...workPages,
    ...blogPages,
    ...localSEOPages
  ];

  return entries.filter(
    (entry, index, allEntries) =>
      allEntries.findIndex((item) => item.url === entry.url) === index
  );
}
