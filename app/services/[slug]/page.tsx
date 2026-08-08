import { notFound } from "next/navigation";
import Link from "next/link";
import { Metadata } from "next";
import { ArrowRight, Compass, CheckCircle2, ChevronRight, Share2, TrendingUp, Search, FileText, Layers, Image as ImageIcon, Laptop, MousePointer, UserPlus, BarChart3, Users, LucideIcon, MapPin, Activity, MessageSquare, ShoppingBag, Percent, Smartphone } from "lucide-react";
import { services } from "@/data/services";
import CTA from "@/components/CTA";

const iconMap: Record<string, LucideIcon> = {
  Compass,
  Share2,
  TrendingUp,
  Search,
  FileText,
  Layers,
  Image: ImageIcon,
  Laptop,
  MousePointer,
  UserPlus,
  BarChart3,
  Users,
  MapPin,
  Activity,
  MessageSquare,
  ShoppingBag,
  Percent,
  Smartphone
};

export async function generateStaticParams() {
  return services.map((service) => ({
    slug: service.slug
  }));
}

interface ServicePageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);

  if (!service) {
    return {
      title: "Service Not Found"
    };
  }

  return {
    title: `${service.title} Agency in Chennai, Namakkal, Karur & Mohanur | UDAYA MARKETING`,
    description: `UDAYA MARKETING is a premium ${service.title} agency serving Chennai, Namakkal, Karur, and Mohanur. Explore our custom scope, deliverables, and performance campaigns.`,
    alternates: {
      canonical: `https://udayamarketing.com/services/${slug}`
    },
    openGraph: {
      title: `${service.title} Agency in Chennai, Namakkal, Karur & Mohanur | UDAYA MARKETING`,
      description: service.shortDescription,
      url: `https://udayamarketing.com/services/${slug}`,
      images: [{ url: "/logo.png", alt: service.title }]
    },
    twitter: {
      card: "summary_large_image",
      title: `${service.title} Agency in Chennai, Namakkal, Karur & Mohanur | UDAYA MARKETING`,
      description: service.shortDescription,
      images: ["/logo.png"]
    }
  };
}

export default async function IndividualServicePage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  const Icon = iconMap[service.iconName] || Compass;

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": service.title,
    "description": service.description,
    "provider": {
      "@type": "Organization",
      "name": "UDAYA MARKETING",
      "url": "https://udayamarketing.com"
    }
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://udayamarketing.com"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Services",
        "item": "https://udayamarketing.com/services"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": service.title,
        "item": `https://udayamarketing.com/services/${slug}`
      }
    ]
  };

  const approaches = [
    { num: "01", title: "Research & Audit", desc: "We review existing data, audit active campaigns, and identify channels where your prospects hang out." },
    { num: "02", title: "Audience Profiling", desc: "We define high-intent buyer profiles and map dynamic target segments based on interest and behaviors." },
    { num: "03", title: "Creative Blueprint", desc: "Our creative team builds high-converting ad copies, design templates, and interactive assets." },
    { num: "04", title: "Campaign Execution", desc: "We launch structured campaigns on target channels, setting up advanced tracking filters." },
    { num: "05", title: "Ongoing Optimization", desc: "We continually test headlines, creatives, and landing pages to reduce acquisition costs." },
    { num: "06", title: "Transparent Reporting", desc: "You receive direct access to live performance dashboards showing exact client acquisition rates." }
  ];

  const standardPlatforms = [
    { name: "Meta Ads Manager", desc: "Facebook & Instagram campaigns targeting customized client segments." },
    { name: "Google Marketing Platform", desc: "High-intent search, display, and YouTube video ad sequences." },
    { name: "LinkedIn Campaign Manager", desc: "Precision B2B filters reaching corporate decision-makers." },
    { name: "Google Analytics 4 / GTM", desc: "Server-side attribution models and custom conversion tracking." }
  ];

  return (
    <div className="space-y-24 md:space-y-32 pb-0">
      {/* Dynamic JSON-LD Schema Marks */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Visible Breadcrumbs */}
      <nav className="max-w-7xl mx-auto px-6 pt-6" aria-label="Breadcrumb">
        <ol className="flex items-center space-x-2 text-xs font-mono uppercase tracking-wider text-gray-400">
          <li>
            <Link href="/" className="hover:text-accent transition-colors">
              Home
            </Link>
          </li>
          <li className="flex items-center space-x-2">
            <ChevronRight className="w-3 h-3 text-gray-300" />
            <Link href="/services" className="hover:text-accent transition-colors">
              Services
            </Link>
          </li>
          <li className="flex items-center space-x-2">
            <ChevronRight className="w-3 h-3 text-gray-300" />
            <span className="text-gray-600 font-semibold">{service.title}</span>
          </li>
        </ol>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="space-y-8 max-w-4xl">
          <div className="flex items-center space-x-3">
            <span className="font-mono text-sm text-accent font-medium">{service.number}</span>
            <Icon className="w-5 h-5 text-accent" />
            <span className="text-xs uppercase tracking-widest font-extrabold text-accent">Service Profile</span>
          </div>
          <h1 className="text-4xl md:text-7xl font-bold uppercase tracking-tight leading-[0.95] text-primary">
            {service.title}
          </h1>
          <p className="text-muted text-lg md:text-xl font-light leading-relaxed max-w-2xl pt-2">
            {service.description}
          </p>
        </div>
      </section>

      {/* Internal Linking / Location SEO Hub */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="bg-white border border-gray-150 p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs uppercase tracking-widest font-bold text-gray-400 font-mono">Service Availability</p>
            <h3 className="text-sm font-bold uppercase text-primary">
              Looking for {service.title} in Chennai, Namakkal, Karur, or Mohanur?
            </h3>
          </div>
          <div className="flex flex-wrap items-center gap-4 shrink-0 text-xs font-mono font-semibold uppercase tracking-wider">
            <Link href="/digital-marketing-agency-chennai" className="text-accent hover:text-primary transition-colors">
              Chennai Hub →
            </Link>
            <span className="text-gray-300">|</span>
            <Link href="/digital-marketing-agency-namakkal" className="text-accent hover:text-primary transition-colors">
              Namakkal Hub →
            </Link>
            <span className="text-gray-300">|</span>
            <Link href="/digital-marketing-agency-karur" className="text-accent hover:text-primary transition-colors">
              Karur Hub →
            </Link>
            <span className="text-gray-300">|</span>
            <Link href="/digital-marketing-agency-mohanur" className="text-accent hover:text-primary transition-colors">
              Mohanur Hub →
            </Link>
          </div>
        </div>
      </section>

      {/* Main Breakdown Details */}
      <section className="bg-white border-y border-gray-100 py-20">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <h2 className="text-2xl font-bold uppercase tracking-tight text-primary">WHAT YOU GET</h2>
            <p className="text-muted text-sm leading-relaxed font-light">
              We design specific workflows and hand over complete assets. No hidden retainer fees, full transparent project deliverables.
            </p>
            <div className="pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center space-x-2 text-sm font-semibold uppercase tracking-wider text-accent hover:text-primary transition-colors"
              >
                <span>Request Custom Scope</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
          <div className="lg:col-span-7 bg-gray-50/50 p-8 border border-gray-100">
            <ul className="space-y-4">
              {service.deliverables.map((del) => (
                <li key={del} className="flex items-start space-x-3 text-sm md:text-base font-semibold uppercase font-display text-primary">
                  <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                  <span>{del}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Our Approach Timeline */}
      <section className="max-w-7xl mx-auto px-6 space-y-16">
        <div className="space-y-4">
          <span className="text-xs uppercase tracking-widest font-bold text-accent">OUR WORKFLOW</span>
          <h2 className="text-3xl md:text-5xl font-bold uppercase tracking-tight leading-none text-primary">
            THE METHODOLOGY
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {approaches.map((app) => (
            <div key={app.num} className="border border-gray-150 p-8 space-y-3 bg-white hover:border-accent/20 transition-premium">
              <span className="font-mono text-sm text-accent font-semibold">{app.num}</span>
              <h3 className="text-lg font-bold uppercase tracking-tight text-primary">{app.title}</h3>
              <p className="text-muted text-sm leading-relaxed font-light">{app.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Platform Integrations */}
      <section className="max-w-7xl mx-auto px-6 space-y-16">
        <div className="space-y-4">
          <span className="text-xs uppercase tracking-widest font-bold text-accent">CHANNELS & TECHNOLOGY</span>
          <h2 className="text-3xl md:text-5xl font-bold uppercase tracking-tight leading-none text-primary">
            INTEGRATED PLATFORMS
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {standardPlatforms.map((plat) => (
            <div key={plat.name} className="bg-white border border-gray-100 p-6 space-y-2 hover:border-accent/25 transition-premium">
              <h4 className="text-sm font-mono font-bold uppercase tracking-wider text-primary">{plat.name}</h4>
              <p className="text-muted text-xs leading-relaxed font-light">{plat.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <CTA
        heading={`Let's build your ${service.title} campaign`}
        subheading="Start with a custom strategy audit before launching your marketing budget."
        buttonText={service.cta}
      />
    </div>
  );
}
