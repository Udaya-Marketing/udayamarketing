import Link from "next/link";
import { ArrowRight, CheckCircle2, ChevronRight, MapPin, Phone, Mail } from "lucide-react";
import CTA from "@/components/CTA";

export const metadata = {
  title: "Digital Marketing Agency in Chennai | UDAYA MARKETING",
  description: "UDAYA MARKETING is the leading digital marketing company in Chennai. Scale your business with local SEO, enterprise SEO, Google Ads, Meta Ads, web design, and custom Next.js web solutions for SaaS, IT, and local brands.",
  alternates: {
    canonical: "https://udayamarketing.com/digital-marketing-agency-chennai"
  },
  openGraph: {
    title: "Digital Marketing Agency in Chennai | UDAYA MARKETING",
    description: "Scale your Chennai business with enterprise SEO, Google Ads, Meta Ads, and custom SaaS web development.",
    url: "https://udayamarketing.com/digital-marketing-agency-chennai",
    images: [{ url: "/logo.png", alt: "Udaya Marketing Chennai" }]
  }
};

export default function ChennaiLocationPage() {
  const localServices = [
    { title: "SEO Services in Chennai", desc: "Rank at the top of Google searches. Optimize for competitive regional and international search intent to drive organic acquisition.", link: "/services/seo" },
    { title: "Google Ads & PPC in Chennai", desc: "Launch high-performance search campaigns targeting B2B tech decision-makers and regional consumers.", link: "/services/google-ads" },
    { title: "Meta Ads (Facebook & Instagram)", desc: "Build social authority, design high-converting visual grids, and scale qualified customer inquiries.", link: "/services/meta-ads" },
    { title: "SaaS & Web Development", desc: "Build blazing-fast Next.js portals, custom Shopify storefronts, and optimized landing experiences.", link: "/services/website-development" },
    { title: "Mobile App Development", desc: "Design and build responsive, native cross-platform iOS & Android mobile apps.", link: "/services/app-development" },
    { title: "Social Media Marketing", desc: "Manage organic brand footprint, catalog design layouts, and run custom creator campaigns.", link: "/services/social-media-marketing" },
    { title: "Personal Branding & Corporate Design", desc: "Establish founder authority and corporate visual systems that command value.", link: "/services/branding" },
    { title: "Lead Generation Automation", desc: "Build automated captures and connect qualified pipelines straight into your corporate CRM.", link: "/services/lead-generation" }
  ];

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "UDAYA MARKETING Chennai",
    "url": "https://udayamarketing.com/digital-marketing-agency-chennai",
    "logo": "https://udayamarketing.com/logo.png",
    "telephone": "+919208660866",
    "email": "hello@udayamarketing.com",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Chennai",
      "addressRegion": "Tamil Nadu",
      "addressCountry": "India"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "13.0827",
      "longitude": "80.2707"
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
        "name": "Locations",
        "item": "https://udayamarketing.com/digital-marketing-agency-chennai"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": "Chennai",
        "item": "https://udayamarketing.com/digital-marketing-agency-chennai"
      }
    ]
  };

  return (
    <div className="space-y-24 md:space-y-32 pb-0">
      {/* Dynamic JSON-LD Schema Marks */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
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
            <span>Locations</span>
          </li>
          <li className="flex items-center space-x-2">
            <ChevronRight className="w-3 h-3 text-gray-300" />
            <span className="text-gray-600 font-semibold">Chennai</span>
          </li>
        </ol>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="space-y-8 max-w-4xl">
          <span className="text-xs uppercase tracking-widest font-extrabold text-accent bg-accent/5 px-3 py-1.5 rounded-none inline-block">
            REGIONAL SEO HUB
          </span>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold uppercase tracking-tight leading-[0.95] text-primary">
            Digital Marketing Agency <br />
            in <span className="text-accent">Chennai</span>
          </h1>
          <p className="text-muted text-lg md:text-xl font-light leading-relaxed max-w-3xl pt-2">
            UDAYA MARKETING helps SaaS platforms, IT providers, and local brands in Chennai grow through advanced SEO, search engine optimization, Google Ads, Meta Ads, website development, mobile apps, and visual branding.
          </p>
        </div>
      </section>

      {/* Economic context focus */}
      <section className="bg-white border-y border-gray-100 py-20">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 text-2xl font-bold uppercase tracking-tight text-primary leading-tight">
            SUPPORTING CHENNAI'S GLOBAL SAAS, AUTOMOTIVE & IT SERVICES ECOSYSTEMS.
          </div>
          <div className="lg:col-span-7 space-y-6 text-muted text-base md:text-lg font-light leading-relaxed">
            <p>
              As the SaaS capital and one of the largest tech clusters in India, Chennai is home to highly competitive B2B and consumer markets. Standing out online requires more than basic setups—it demands micro-targeted search marketing, conversion-focused user journeys, and robust server-side attribution.
            </p>
            <p>
              We design organic content funnels targeting high-volume keywords, configure structured Google search networks to acquire buyers, and optimize visual layouts. We help Chennai enterprises build digital programs that drive predictable signups and leads.
            </p>
          </div>
        </div>
      </section>

      {/* Regional Services Grid */}
      <section className="max-w-7xl mx-auto px-6 space-y-16">
        <div className="space-y-4">
          <span className="text-xs uppercase tracking-widest font-bold text-accent font-mono">CHENNAI LOCAL BUSINESS</span>
          <h2 className="text-3xl md:text-5xl font-bold uppercase tracking-tight text-primary">
            Our Digital Marketing Services in Chennai
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {localServices.map((srv) => (
            <div
              key={srv.title}
              className="bg-white border border-gray-100 p-8 flex flex-col justify-between hover:border-accent/35 transition-premium group"
            >
              <div className="space-y-3">
                <h3 className="text-xl font-bold uppercase tracking-tight text-primary">{srv.title}</h3>
                <p className="text-muted text-sm leading-relaxed font-light">{srv.desc}</p>
              </div>
              <div className="pt-6">
                <Link
                  href={srv.link}
                  className="inline-flex items-center space-x-2 text-xs font-semibold uppercase tracking-wider text-primary group-hover:text-accent transition-colors"
                >
                  <span>Explore Service</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Related Case Study block */}
      <section className="max-w-7xl mx-auto px-6 space-y-12">
        <div className="border border-gray-150 p-8 md:p-12 bg-white flex flex-col md:flex-row gap-8 items-center">
          <div className="flex-1 space-y-4">
            <span className="text-xs font-mono tracking-widest text-accent font-semibold uppercase">Chennai Case Spotlight</span>
            <h3 className="text-2xl md:text-3xl font-bold uppercase tracking-tight text-primary leading-tight">
              Scaling Web Conversions for Cloud Scaleups
            </h3>
            <p className="text-muted text-sm leading-relaxed font-light">
              See how we rebuilt the digital identity and cloud consulting funnel for Justvy Global Innovations LLP, deploying custom Next.js configurations that reduced bounce rates by 40% and boosted consultation bookings.
            </p>
          </div>
          <div className="shrink-0">
            <Link
              href="/work/justvy-global-innovations"
              className="inline-flex items-center space-x-2 py-4 px-8 bg-primary text-white text-xs font-semibold uppercase tracking-wider hover:bg-accent transition-colors"
            >
              <span>View Case Study</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTA
        heading="SCALE YOUR CHENNAI BUSINESS"
        subheading="Request a localized digital audit to analyze your search positioning and advertising conversion rate."
        buttonText="Get a Strategy Audit"
      />
    </div>
  );
}
