import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, ChevronRight, ArrowLeft } from "lucide-react";
import { caseStudies } from "@/data/caseStudies";
import { projects } from "@/data/projects";
import CTA from "@/components/CTA";

export async function generateStaticParams() {
  // Return all slugs from projects to ensure all work pages render statically
  return projects.map((p) => ({
    slug: p.slug
  }));
}

interface WorkDetailPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({ params }: WorkDetailPageProps) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return {
      title: "Project Not Found"
    };
  }

  const seoTitles: Record<string, string> = {
    cinigama: "Cinigama Website Development & Digital Marketing | UDAYA Marketing",
    "cafe-munnar": "Cafe Munnar Digital Marketing & Website Development | UDAYA Marketing",
    frameji: "Frameji E-commerce Website & Digital Marketing | UDAYA Marketing",
    "santhiya-vaathu-kadai": "Restaurant Digital Marketing in Namakkal | UDAYA Marketing",
    "sellam-associates": "Sellam Associates Website Development & Digital Marketing | UDAYA Marketing"
  };

  return {
    title: seoTitles[slug] || `${project.clientName} Project Showcase | UDAYA MARKETING`,
    description: project.description,
    alternates: {
      canonical: `https://udayamarketing.com/work/${slug}`
    },
    openGraph: {
      title: `${project.clientName} Project Showcase | UDAYA MARKETING`,
      description: `Explore our custom branding, design, and search campaign work for ${project.clientName} in the ${project.industry} industry.`,
      url: `https://udayamarketing.com/work/${slug}`,
      images: [{ url: project.imageUrl, alt: project.clientName }]
    }
  };
}

export default async function WorkDetailPage({ params }: WorkDetailPageProps) {
  const { slug } = await params;
  
  // Find project first
  const project = projects.find((p) => p.slug === slug);
  if (!project) {
    notFound();
  }

  // Find detailed case study if it exists
  const detailedStudy = caseStudies.find((c) => c.slug === slug);

  // Construct a fallback study if a detailed study does not exist
  const study = detailedStudy || {
    clientName: project.clientName,
    industry: project.industry,
    title: project.title,
    services: project.services,
    imageUrl: project.imageUrl,
    challenge: project.description,
    objective: "Establish digital search authority and capture qualified regional customer pipelines.",
    strategy: `Deploying a custom suite of ${project.services.join(", ")}, we optimized key conversion funnels, launched hyper-targeted geographical search campaigns, and established a premium visual position in the market.`,
    execution: `We re-engineered campaigns setups, established precise mapping parameters, and continuously tested and refined creative messaging structures.`,
    creativeApproach: `Clean, modern styling, bold typography layouts, and high-impact visual design grids to drive premium brand recall.`,
    results: [
      { value: project.shortResult, label: "Performance Contribution" },
      { value: "Direct", label: "Acquisition Funnels" },
      { value: "Active", label: "Market Presence" }
    ],
    keyLearnings: [
      "Dynamic geographical targeting dramatically reduces ad spend waste.",
      "Clear B2B search intent optimization outperforms broad display formats.",
      "Combining high-performance tech with premium aesthetics significantly improves validation rates."
    ]
  };

  // Find 2 related projects (not the current one)
  const related = projects.filter((p) => p.slug !== slug).slice(0, 2);
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: study.title,
    headline: study.title,
    description: project.description,
    url: `https://udayamarketing.com/work/${slug}`,
    image: `https://udayamarketing.com${study.imageUrl}`,
    creator: {
      "@type": "Organization",
      name: "UDAYA Marketing",
      url: "https://udayamarketing.com"
    }
  };
  const breadcrumbData = {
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
        name: "Work",
        item: "https://udayamarketing.com/work"
      },
      {
        "@type": "ListItem",
        position: 3,
        name: project.clientName,
        item: `https://udayamarketing.com/work/${slug}`
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbData) }}
      />
      <div className="space-y-24 md:space-y-32 pb-0">
      {/* Back button + Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-12 md:pt-20 space-y-8">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-gray-400">
          <Link href="/" className="hover:text-accent transition-colors">Home</Link>
          <ChevronRight className="w-3 h-3" />
          <Link href="/work" className="hover:text-accent transition-colors">Work</Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-gray-500">{project.clientName}</span>
        </nav>
        <Link
          href="/work"
          className="inline-flex items-center space-x-2 text-xs font-semibold uppercase tracking-wider text-gray-400 hover:text-accent transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Work</span>
        </Link>

        <div className="space-y-6">
          <div className="flex items-center space-x-2 text-xs uppercase tracking-widest font-bold text-accent">
            <span>{study.clientName}</span>
            <span className="text-gray-300">•</span>
            <span className="text-gray-400 font-medium">{study.industry}</span>
          </div>

          <h1 className="text-3xl md:text-6xl font-bold uppercase tracking-tight leading-none text-primary animate-fade-in">
            {study.title}
          </h1>
          <p className="text-muted text-lg leading-relaxed font-light max-w-3xl">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-2 pt-2">
            {study.services.map((srv) => (
              <span
                key={srv}
                className="text-xs uppercase font-mono tracking-wider font-medium text-gray-500 bg-gray-100 py-1.5 px-3"
              >
                {srv}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Hero Image */}
      <section className="max-w-7xl mx-auto px-6">
        {study.imageUrl.includes("frameji-banner") ? (
          <div className="w-full overflow-hidden bg-[#0f1419] border border-gray-100">
            <Image
              src={study.imageUrl}
              alt={`${study.clientName} ${study.industry} case-study visual`}
              width={1420}
              height={494}
              className="w-full h-auto object-contain"
              priority
              sizes="100vw"
            />
          </div>
        ) : (
          <div className="relative aspect-video w-full overflow-hidden bg-gray-50 border border-gray-100">
            <Image
              src={study.imageUrl}
              alt={`${study.clientName} ${study.industry} case-study visual`}
              fill
              className="object-cover"
              priority
              sizes="100vw"
            />
          </div>
        )}
      </section>

      {/* Narrative Breakdown */}
      <section className="max-w-4xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-12">
        {/* Large Results Metrics Left */}
        <div className="md:col-span-4 space-y-8">
          <h3 className="text-xs uppercase tracking-widest font-bold text-gray-400">Campaign Outcomes</h3>
          <div className="space-y-6">
            {study.results.map((res) => (
              <div key={res.label} className="border-l-2 border-accent pl-6 py-2 space-y-1">
                <p className="text-3xl md:text-4xl font-extrabold text-primary tracking-tight font-display">
                  {res.value}
                </p>
                <p className="text-[10px] uppercase font-mono tracking-widest text-gray-400 font-medium">
                  {res.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Narrative Details Right */}
        <div className="md:col-span-8 space-y-12">
          {/* Challenge */}
          <div className="space-y-4">
            <h2 className="text-xl font-bold uppercase tracking-tight text-primary">01 — The Challenge</h2>
            <p className="text-muted text-base leading-relaxed font-light">{study.challenge}</p>
          </div>

          {/* Strategy */}
          <div className="space-y-4">
            <h2 className="text-xl font-bold uppercase tracking-tight text-primary">02 — The Strategy</h2>
            <p className="text-muted text-base leading-relaxed font-light">{study.strategy}</p>
          </div>

          {/* Execution */}
          <div className="space-y-4">
            <h2 className="text-xl font-bold uppercase tracking-tight text-primary">03 — Execution & Creative</h2>
            <p className="text-muted text-base leading-relaxed font-light">{study.execution}</p>
            <p className="text-muted text-base leading-relaxed font-light italic bg-gray-50 p-4 border-l border-gray-200">
              {study.creativeApproach}
            </p>
          </div>

          {/* Key Learnings */}
          <div className="space-y-4">
            <h2 className="text-xl font-bold uppercase tracking-tight text-primary">04 — Key Takeaways</h2>
            <ul className="space-y-3">
              {study.keyLearnings.map((learn, idx) => (
                <li key={idx} className="flex items-start space-x-3 text-sm text-muted">
                  <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                  <span>{learn}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Related Projects */}
      <section className="max-w-7xl mx-auto px-6 border-t border-gray-200 pt-20 space-y-12">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold uppercase tracking-tight text-primary">Related Case Studies</h3>
          <Link
            href="/work"
            className="inline-flex items-center space-x-2 text-xs font-semibold uppercase tracking-wider text-gray-400 hover:text-accent transition-colors"
          >
            <span>See All Work</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {related.map((project) => (
            <Link
              key={project.slug}
              href={`/work/${project.slug}`}
              className="group block bg-white border border-gray-150 p-6 md:p-8 hover:border-accent/30 transition-premium flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center space-x-2 text-[10px] uppercase tracking-widest font-semibold text-accent">
                  <span>{project.clientName}</span>
                  <span className="text-gray-300">•</span>
                  <span>{project.industry}</span>
                </div>
                <h4 className="text-xl font-bold uppercase tracking-tight text-primary leading-tight group-hover:text-accent transition-colors">
                  {project.title}
                </h4>
              </div>
              <div className="flex items-center space-x-2 text-xs font-semibold uppercase tracking-wider text-primary group-hover:text-accent transition-colors pt-6 mt-6 border-t border-gray-50">
                <span>Explore Project</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA */}
      <CTA
        heading="READY TO GROW WITH PURPOSE?"
        subheading="Every business has a different growth opportunity. At UDAYA Marketing, we combine strategy, creative execution, website development and digital marketing to help brands build a stronger online presence and achieve meaningful business growth."
        buttonText="Let's Talk"
      />
      </div>
    </>
  );
}
