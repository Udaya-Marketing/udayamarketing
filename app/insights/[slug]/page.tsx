import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { ArrowLeft, Clock, Calendar, ArrowRight, Share2 } from "lucide-react";
import { blogPosts } from "@/data/blogPosts";
import CTA from "@/components/CTA";

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug
  }));
}

interface ArticlePageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);

  if (!post) {
    return { title: "Article Not Found" };
  }

  return {
    title: post.seoTitle || `${post.title} | UDAYA Marketing`,
    description: post.metaDescription || post.excerpt,
    alternates: {
      canonical: `https://udayamarketing.com/insights/${post.slug}`
    },
    openGraph: {
      title: post.seoTitle || post.title,
      description: post.metaDescription || post.excerpt,
      url: `https://udayamarketing.com/insights/${post.slug}`,
      images: [{ url: post.imageUrl, alt: post.imageAlt || post.title }],
      type: "article"
    }
  };
}

export default async function BlogArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  // Related articles: prefer the same category, then fill with recent insights
  const related = [
    ...blogPosts.filter((p) => p.slug !== slug && p.category === post.category),
    ...blogPosts.filter((p) => p.slug !== slug && p.category !== post.category)
  ].slice(0, 2);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    author: {
      "@type": "Person",
      name: post.author.name
    },
    publisher: {
      "@type": "Organization",
      name: "UDAYA Marketing",
      url: "https://udayamarketing.com"
    },
    mainEntityOfPage: `https://udayamarketing.com/insights/${post.slug}`,
    image: `https://udayamarketing.com${post.imageUrl}`,
    datePublished: post.datePublished || new Date(post.date).toISOString().slice(0, 10)
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://udayamarketing.com"
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Insights",
        item: "https://udayamarketing.com/insights"
      },
      {
        "@type": "ListItem",
        position: 3,
        name: post.title,
        item: `https://udayamarketing.com/insights/${post.slug}`
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <div className="space-y-24 md:space-y-32 pb-0">
      <nav aria-label="Breadcrumb" className="max-w-3xl mx-auto px-6 pt-8 text-xs text-gray-400 flex items-center gap-2">
        <Link href="/" className="hover:text-accent">Home</Link>
        <span>/</span>
        <Link href="/insights" className="hover:text-accent">Insights</Link>
        <span>/</span>
        <span className="text-gray-500">{post.title}</span>
      </nav>
      {/* Header and Meta */}
      <section className="max-w-3xl mx-auto px-6 pt-12 md:pt-20 space-y-6">
        <Link
          href="/insights"
          className="inline-flex items-center space-x-2 text-xs font-semibold uppercase tracking-wider text-gray-400 hover:text-accent transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Insights</span>
        </Link>

        <div className="space-y-4">
          <span className="text-xs uppercase tracking-widest font-extrabold text-accent bg-accent/5 px-2.5 py-1 rounded-none inline-block">
            {post.category}
          </span>
          <h1 className="text-3xl md:text-5xl font-bold uppercase tracking-tight text-primary leading-tight">
            {post.title}
          </h1>
        </div>

        {/* Author info & Read metadata */}
        <div className="flex items-center justify-between border-y border-gray-150 py-4 text-xs text-gray-500">
          <div className="flex items-center space-x-3">
            {/* Avatar placeholder */}
            <div className="w-8 h-8 rounded-full bg-gray-200 relative overflow-hidden">
              <div className="absolute inset-0 bg-primary/10 flex items-center justify-center font-bold text-primary text-[10px]">
                UM
              </div>
            </div>
            <div>
              <p className="font-bold text-primary">{post.author.name}</p>
              <p className="text-gray-400 font-light">{post.author.role}</p>
            </div>
          </div>
          <div className="flex items-center space-x-6">
            <span className="flex items-center">
              <Calendar className="w-3.5 h-3.5 mr-1 text-gray-400" /> {post.date}
            </span>
            <span className="flex items-center">
              <Clock className="w-3.5 h-3.5 mr-1 text-gray-400" /> {post.readTime}
            </span>
          </div>
        </div>
      </section>

      {/* Featured image */}
      <section className="max-w-5xl mx-auto px-6">
        {post.imageUrl.includes("frameji-banner") ? (
          <div className="w-full overflow-hidden bg-[#0f1419]">
            <Image
              src={post.imageUrl}
              alt={post.imageAlt || post.title}
              width={1420}
              height={494}
              className="w-full h-auto object-contain"
              priority
              sizes="100vw"
            />
          </div>
        ) : (
          <div className="relative aspect-video w-full overflow-hidden bg-gray-50">
            <Image
              src={post.imageUrl}
              alt={post.imageAlt || post.title}
              fill
              className="object-cover"
              priority
              sizes="100vw"
            />
          </div>
        )}
      </section>

      {/* Core Article Content (Typographic focus) */}
      <section className="max-w-5xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Table of Contents / Sharing Panel (Sticky Left) */}
        <div className="lg:col-span-3 lg:sticky lg:top-28 space-y-8 hidden lg:block">
          {/* Table of Contents */}
          <div className="space-y-4">
            <h4 className="text-xs uppercase tracking-widest font-bold text-gray-400">On This Page</h4>
            <nav className="flex flex-col space-y-2.5 text-xs text-gray-500 font-medium">
              <a href="#article-body" className="hover:text-accent border-l border-gray-200 pl-3">Introduction</a>
              <a href="#article-body" className="hover:text-accent border-l border-gray-200 pl-3">Strategic Alignment</a>
              <a href="#article-body" className="hover:text-accent border-l border-gray-200 pl-3">Key Principles</a>
            </nav>
          </div>

          {/* Social Share Buttons */}
          <div className="space-y-4 pt-4 border-t border-gray-100">
            <h4 className="text-xs uppercase tracking-widest font-bold text-gray-400 flex items-center">
              <Share2 className="w-3.5 h-3.5 mr-1.5" /> Share Article
            </h4>
            <div className="flex items-center space-x-3 text-gray-400">
              <a href="#" className="p-2 border border-gray-150 hover:border-accent hover:text-accent transition-colors" aria-label="Share on Facebook">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0 -5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                </svg>
              </a>
              <a href="#" className="p-2 border border-gray-150 hover:border-accent hover:text-accent transition-colors" aria-label="Share on Twitter">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path>
                </svg>
              </a>
              <a href="#" className="p-2 border border-gray-150 hover:border-accent hover:text-accent transition-colors" aria-label="Share on LinkedIn">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                  <rect x="2" y="9" width="4" height="12"></rect>
                  <circle cx="4" cy="4" r="2"></circle>
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Article content block */}
        <div className="lg:col-span-9 max-w-2xl mx-auto lg:mx-0">
          <div
            id="article-body"
            className="prose prose-gray max-w-none prose-p:font-normal prose-p:text-[18px] prose-p:leading-[1.65] prose-p:mb-4 prose-headings:font-bold prose-headings:tracking-tight prose-a:text-accent hover:prose-a:text-primary prose-blockquote:border-l-accent prose-blockquote:bg-gray-50 prose-blockquote:p-6 prose-blockquote:font-medium prose-blockquote:italic"
            dangerouslySetInnerHTML={{ __html: post.content }}
          ></div>
          <div className="mt-12 border-y border-gray-200 py-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
            <p className="text-primary font-bold">Need practical help with this challenge?</p>
            <div className="flex flex-wrap gap-3">
              <Link href="/services" className="px-5 py-3 bg-primary text-white text-xs font-semibold uppercase tracking-wider hover:bg-accent transition-colors">
                Explore Services
              </Link>
              <Link href="/contact" className="px-5 py-3 border border-gray-300 text-primary text-xs font-semibold uppercase tracking-wider hover:border-accent hover:text-accent transition-colors">
                Contact Udaya
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Related insights */}
      <section className="max-w-7xl mx-auto px-6 border-t border-gray-200 pt-20 space-y-12">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold uppercase tracking-tight text-primary">Related Insights</h3>
          <Link
            href="/insights"
            className="inline-flex items-center space-x-2 text-xs font-semibold uppercase tracking-wider text-gray-400 hover:text-accent transition-colors"
          >
            <span>All Articles</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {related.map((post) => (
            <Link
              key={post.slug}
              href={`/insights/${post.slug}`}
              className="group block bg-white border border-gray-150 p-6 hover:border-accent/30 transition-premium flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center space-x-2 text-[10px] uppercase tracking-widest font-semibold text-accent">
                  <span>{post.category}</span>
                  <span className="text-gray-300">•</span>
                  <span>{post.date}</span>
                </div>
                <h4 className="text-lg font-bold uppercase tracking-tight text-primary leading-tight group-hover:text-accent transition-colors">
                  {post.title}
                </h4>
              </div>
              <div className="flex items-center space-x-2 text-xs font-semibold uppercase tracking-wider text-primary group-hover:text-accent transition-colors pt-6 mt-6 border-t border-gray-50">
                <span>Read Article</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA */}
      <CTA />
      </div>
    </>
  );
}
