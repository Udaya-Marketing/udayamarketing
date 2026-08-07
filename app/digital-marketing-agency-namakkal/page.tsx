import Link from "next/link";
import { ArrowRight, CheckCircle2, ChevronRight, MapPin, Phone, Mail } from "lucide-react";
import CTA from "@/components/CTA";

export const metadata = {
  title: "Digital Marketing Agency in Namakkal | UDAYA MARKETING",
  description: "UDAYA MARKETING is the leading digital marketing company in Namakkal. Scale your business with local SEO, Google Ads, Meta Ads, web development and e-commerce solutions tailored for transport, poultry and local industries.",
  alternates: {
    canonical: "https://udayamarketing.com/digital-marketing-agency-namakkal"
  },
  openGraph: {
    title: "Digital Marketing Agency in Namakkal | UDAYA MARKETING",
    description: "Scale your Namakkal business with local SEO, Google Ads, Meta Ads, and web development. Growth built on strategy and metrics.",
    url: "https://udayamarketing.com/digital-marketing-agency-namakkal",
    images: [{ url: "/logo.png", alt: "Udaya Marketing Namakkal" }]
  }
};

export default function NamakkalLocationPage() {
  const localServices = [
    { title: "SEO Services in Namakkal", desc: "Rank at the top of Google searches for local buyers. Optimize your Google Business Profile and capture regional intent.", link: "/services/local-seo" },
    { title: "Google Ads in Namakkal", desc: "Reach active buyers looking for transport body builders, poultry products, and local services in Namakkal.", link: "/services/google-ads" },
    { title: "Meta Ads in Namakkal", desc: "Scale consumer and B2B inquiries across Facebook and Instagram using high-converting graphic ads.", link: "/services/meta-ads" },
    { title: "Facebook & Instagram Ads", desc: "Build social proof, engage regional groups, and capture high-intent leads for Namakkal brands.", link: "/services/facebook-ads" },
    { title: "Website Development in Namakkal", desc: "Get a blazing-fast, mobile-responsive business website optimized for local SEO rankings.", link: "/services/website-development" },
    { title: "E-commerce Development", desc: "Launch secure online stores (Shopify, WordPress) to sell products and manage local orders.", link: "/services/ecommerce-development" },
    { title: "Social Media Marketing in Namakkal", desc: "Manage your organic pages, design editorial grids, and run local brand awareness programs.", link: "/services/social-media-marketing" },
    { title: "Branding & Logo Design", desc: "Establish a premium brand identity that commands higher market value and builds long-term customer trust.", link: "/services/branding" }
  ];

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "UDAYA MARKETING Namakkal",
    "url": "https://udayamarketing.com/digital-marketing-agency-namakkal",
    "logo": "https://udayamarketing.com/logo.png",
    "telephone": "+919208660866",
    "email": "hello@udayamarketing.com",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Namakkal",
      "addressRegion": "Tamil Nadu",
      "addressCountry": "India"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "11.2189",
      "longitude": "78.1673"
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
        "item": "https://udayamarketing.com/digital-marketing-agency-namakkal"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": "Namakkal",
        "item": "https://udayamarketing.com/digital-marketing-agency-namakkal"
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
            <span className="text-gray-600 font-semibold">Namakkal</span>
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
            in <span className="text-accent">Namakkal</span>
          </h1>
          <p className="text-muted text-lg md:text-xl font-light leading-relaxed max-w-3xl pt-2">
            UDAYA MARKETING helps businesses in Namakkal grow through digital marketing, SEO, Google Ads, Meta Ads, Facebook Ads, Instagram Ads, YouTube Ads, social media marketing, website development, e-commerce solutions and branding.
          </p>
        </div>
      </section>

      {/* Economic context focus */}
      <section className="bg-white border-y border-gray-100 py-20">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 text-2xl font-bold uppercase tracking-tight text-primary leading-tight">
            SUPPORTING NAMAKKAL'S KEY POULTRY, TRANSPORT & MANUFACTURING HUBS.
          </div>
          <div className="lg:col-span-7 space-y-6 text-muted text-base md:text-lg font-light leading-relaxed">
            <p>
              Namakkal is globally famous for its poultry farming infrastructure and massive transport logistics networks. As transport fleet operators, body builders, and poultry feed manufacturers expand national operations, relying solely on offline networks limits scale.
            </p>
            <p>
              We craft localized search engines programs, run B2B lead campaigns on Google search queries, and optimize visual social content. We help corporate entities in Namakkal reach distributors, partners, and customers across India efficiently.
            </p>
          </div>
        </div>
      </section>

      {/* Regional Services Grid */}
      <section className="max-w-7xl mx-auto px-6 space-y-16">
        <div className="space-y-4">
          <span className="text-xs uppercase tracking-widest font-bold text-accent font-mono">NAMAKKAL LOCAL BUSINESS</span>
          <h2 className="text-3xl md:text-5xl font-bold uppercase tracking-tight text-primary">
            Our Digital Marketing Services in Namakkal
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
            <span className="text-xs font-mono tracking-widest text-accent font-semibold uppercase">Namakkal Case Spotlight</span>
            <h3 className="text-2xl md:text-3xl font-bold uppercase tracking-tight text-primary leading-tight">
              Scaling Healthcare Tech Registrations
            </h3>
            <p className="text-muted text-sm leading-relaxed font-light">
              See how we built a regional B2B search and lead funnel strategy for Crucian Infotech to scale patient management software adoption across clinics.
            </p>
          </div>
          <div className="shrink-0">
            <Link
              href="/work/crucian-infotech"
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
        heading="SCALE YOUR NAMAKKAL BUSINESS"
        subheading="Request a localized strategy audit to audit your current search rankings and ad structures."
        buttonText="Get a Strategy Audit"
      />
    </div>
  );
}
