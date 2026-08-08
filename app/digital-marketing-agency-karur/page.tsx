import Link from "next/link";
import { ArrowRight, CheckCircle2, ChevronRight, MapPin, Phone, Mail } from "lucide-react";
import CTA from "@/components/CTA";

export const metadata = {
  title: "Digital Marketing Agency in Karur | UDAYA MARKETING",
  description: "UDAYA MARKETING is the top digital marketing company in Karur. Scale your brand online with local SEO, Google Ads, Meta Ads, web design and custom Food Delivery Platform solutions for home textile exporters.",
  alternates: {
    canonical: "https://udayamarketing.com/digital-marketing-agency-karur"
  },
  openGraph: {
    title: "Digital Marketing Agency in Karur | UDAYA MARKETING",
    description: "Scale your Karur business with local SEO, Google Ads, Meta Ads, and web development. Growth built on strategy and metrics.",
    url: "https://udayamarketing.com/digital-marketing-agency-karur",
    images: [{ url: "/logo.png", alt: "Udaya Marketing Karur" }]
  }
};

export default function KarurLocationPage() {
  const localServices = [
    { title: "SEO Services in Karur", desc: "Rank at the top of Google search results for textile buyers and local consumers. Optimize maps and keywords.", link: "/services/local-seo" },
    { title: "Google Ads in Karur", desc: "Reach global buyers searching for handlooms, linens, and home textile manufacturers in Karur.", link: "/services/google-ads" },
    { title: "Meta Ads in Karur", desc: "Build social authority, display visuals, and drive e-commerce sales across Facebook and Instagram.", link: "/services/meta-ads" },
    { title: "Facebook & Instagram Ads", desc: "Generate quality leads, target export managers, and build social trust for Karur manufacturing brands.", link: "/services/facebook-ads" },
    { title: "Website Development in Karur", desc: "Get a custom, high-speed business website optimized for conversion rate and search rankings.", link: "/services/website-development" },
    { title: "E-commerce Development", desc: "Build online storefronts (Shopify, WooCommerce) with integrated payment tools to sell products globally.", link: "/services/ecommerce-development" },
    { title: "Social Media Marketing in Karur", desc: "Manage organic networks, design layout grids, and run custom creator campaigns.", link: "/services/social-media-marketing" },
    { title: "Branding & Logo Design", desc: "Design visual styles, catalogs, and assets that position your brand premium and command recognition.", link: "/services/branding" }
  ];

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "UDAYA MARKETING Karur",
    "url": "https://udayamarketing.com/digital-marketing-agency-karur",
    "logo": "https://udayamarketing.com/logo.png",
    "telephone": "+919208660866",
    "email": "hello@udayamarketing.com",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Karur",
      "addressRegion": "Tamil Nadu",
      "addressCountry": "India"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "10.9601",
      "longitude": "78.0766"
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
        "item": "https://udayamarketing.com/digital-marketing-agency-karur"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": "Karur",
        "item": "https://udayamarketing.com/digital-marketing-agency-karur"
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
            <span className="text-gray-600 font-semibold">Karur</span>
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
            in <span className="text-accent">Karur</span>
          </h1>
          <p className="text-muted text-lg md:text-xl font-light leading-relaxed max-w-3xl pt-2">
            UDAYA MARKETING helps businesses in Karur grow through digital marketing, SEO, Google Ads, Meta Ads, Facebook Ads, Instagram Ads, YouTube Ads, social media marketing, website development, e-commerce solutions and branding.
          </p>
        </div>
      </section>

      {/* Economic context focus */}
      <section className="bg-white border-y border-gray-100 py-20">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 text-2xl font-bold uppercase tracking-tight text-primary leading-tight">
            EMPOWERING KARUR'S TEXTILE EXPORTERS, MANUFACTURERS & HANDLOOMS.
          </div>
          <div className="lg:col-span-7 space-y-6 text-muted text-base md:text-lg font-light leading-relaxed">
            <p>
              Karur is recognized as the major home textile hub of India, exporting handloom products and fabrics to major global retailers. In an era where B2B buyers search and vet suppliers online, having a dated digital footprint directly limits export inquiries.
            </p>
            <p>
              We design custom Google Search Ads to capture wholesale buyers, build high-speed Next.js and Shopify catalogs to showcase home decor product feeds, and implement search strategies targeting international markets.
            </p>
          </div>
        </div>
      </section>

      {/* Regional Services Grid */}
      <section className="max-w-7xl mx-auto px-6 space-y-16">
        <div className="space-y-4">
          <span className="text-xs uppercase tracking-widest font-bold text-accent font-mono">KARUR LOCAL BUSINESS</span>
          <h2 className="text-3xl md:text-5xl font-bold uppercase tracking-tight text-primary">
            Our Digital Marketing Services in Karur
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
            <span className="text-xs font-mono tracking-widest text-accent font-semibold uppercase">Karur Case Spotlight</span>
            <h3 className="text-2xl md:text-3xl font-bold uppercase tracking-tight text-primary leading-tight">
              Scaling E-commerce Sales for Tamilnadu.shop
            </h3>
            <p className="text-muted text-sm leading-relaxed font-light">
              See how we built an online product catalog and scaled customer transactions with Meta dynamic product campaigns for Tamilnadu.shop, driving storefront orders.
            </p>
          </div>
          <div className="shrink-0">
            <Link
              href="/work/tamilnadu-shop"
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
        heading="SCALE YOUR KARUR BUSINESS"
        subheading="Request a localized strategy audit to audit your current search rankings and ad structures."
        buttonText="Get a Strategy Audit"
      />
    </div>
  );
}
