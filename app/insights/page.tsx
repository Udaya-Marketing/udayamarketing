"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Clock, Calendar } from "lucide-react";
import { blogPosts } from "@/data/blogPosts";
import CTA from "@/components/CTA";

export default function InsightsPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = [
    "All",
    "Marketing",
    "SEO",
    "Social Media",
    "Performance",
    "Branding",
    "Technology",
    "Business"
  ];

  const featuredPost = blogPosts.find((p) => p.featured);
  const regularPosts = blogPosts.filter((p) => !p.featured);

  const filteredPosts = activeCategory === "All"
    ? regularPosts
    : blogPosts.filter((p) => p.category.toLowerCase() === activeCategory.toLowerCase());

  return (
    <div className="space-y-24 md:space-y-32 pb-0">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 pt-12 md:pt-20">
        <div className="space-y-8 max-w-4xl">
          <span className="text-xs uppercase tracking-widest font-extrabold text-accent bg-accent/5 px-3 py-1.5 rounded-none inline-block">
            UDAYA INSIGHTS
          </span>
          <h1 className="text-4xl md:text-7xl font-bold uppercase tracking-tight leading-[0.95] text-primary">
            IDEAS FOR THE <br />
            DIGITAL <span className="text-accent">WORLD.</span>
          </h1>
          <p className="text-muted text-lg md:text-xl font-light leading-relaxed max-w-2xl pt-2">
            Read our thoughts on brand positioning, search optimization strategy, advertising hacks, and analytics architectures.
          </p>
        </div>
      </section>

      {/* Featured Article Block */}
      {featuredPost && activeCategory === "All" && (
        <section className="max-w-7xl mx-auto px-6">
          <div className="bg-white border border-gray-150 p-6 md:p-10 hover:border-accent/20 transition-premium group">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Featured Image */}
              <div className="lg:col-span-6 relative aspect-video w-full overflow-hidden bg-gray-50">
                <Image
                  src={featuredPost.imageUrl}
                  alt={featuredPost.imageAlt || featuredPost.title}
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-102"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>

              {/* Featured Meta & Copy */}
              <div className="lg:col-span-6 space-y-6">
                <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-gray-400">
                  <span className="text-accent font-bold uppercase tracking-widest bg-accent/5 px-2.5 py-1">
                    {featuredPost.category}
                  </span>
                  <span className="flex items-center">
                    <Calendar className="w-3.5 h-3.5 mr-1" /> {featuredPost.date}
                  </span>
                  <span className="flex items-center">
                    <Clock className="w-3.5 h-3.5 mr-1" /> {featuredPost.readTime}
                  </span>
                </div>

                <h2 className="text-2xl md:text-4xl font-bold uppercase tracking-tight text-primary leading-tight group-hover:text-accent transition-colors duration-300">
                  {featuredPost.title}
                </h2>

                <p className="text-muted text-sm md:text-base leading-relaxed font-light">
                  {featuredPost.excerpt}
                </p>

                <div className="pt-2">
                  <Link
                    href={`/insights/${featuredPost.slug}`}
                    className="inline-flex items-center space-x-2 text-sm font-semibold uppercase tracking-wider text-primary group-hover:text-accent transition-colors group"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Grid of Articles + Category Filter */}
      <section className="max-w-7xl mx-auto px-6 space-y-12">
        {/* Categories Bar */}
        <div className="flex flex-wrap items-center gap-2 border-b border-gray-200 pb-6">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 text-xs uppercase font-mono font-semibold tracking-wider transition-all duration-200 ${
                activeCategory.toLowerCase() === cat.toLowerCase()
                  ? "bg-primary text-white"
                  : "bg-transparent text-gray-500 hover:text-primary hover:bg-gray-100"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Regular Posts Grid */}
        {filteredPosts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/insights/${post.slug}`}
                className="group block bg-white border border-gray-100 hover:border-accent/30 transition-premium flex flex-col justify-between"
              >
                <div className="space-y-6">
                  {/* Article Card Image */}
                  <div className={`relative aspect-video w-full overflow-hidden ${post.imageUrl.includes("frameji-banner") ? "bg-[#0f1419]" : "bg-gray-50"}`}>
                    <Image
                      src={post.imageUrl}
                      alt={post.imageAlt || post.title}
                      fill
                      className={`${post.imageUrl.includes("frameji-banner") ? "object-contain" : "object-cover"} transition-transform duration-700 ease-out group-hover:scale-104`}
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>

                  {/* Card Content */}
                  <div className="p-6 pt-0 space-y-4">
                    <div className="flex items-center space-x-4 text-[10px] font-mono uppercase tracking-widest text-gray-400">
                      <span className="text-accent font-bold">{post.category}</span>
                      <span>•</span>
                      <span>{post.date}</span>
                    </div>

                    <h3 className="text-lg font-bold uppercase tracking-tight text-primary leading-tight group-hover:text-accent transition-colors duration-300">
                      {post.title}
                    </h3>

                    <p className="text-muted text-xs leading-relaxed font-light line-clamp-3">
                      {post.excerpt}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-4 flex items-center space-x-2 text-xs font-semibold uppercase tracking-wider text-primary group-hover:text-accent transition-colors border-t border-gray-50">
                  <span>Read Article</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white border border-gray-100">
            <p className="text-muted text-sm font-light">No articles found in this category yet. Check back soon.</p>
          </div>
        )}
      </section>

      {/* CTA */}
      <CTA />
    </div>
  );
}
