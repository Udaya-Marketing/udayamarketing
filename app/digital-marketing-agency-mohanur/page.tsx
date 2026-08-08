import Link from "next/link";
import { ArrowRight, CheckCircle2, ChevronRight } from "lucide-react";
import CTA from "@/components/CTA";

export const metadata = {
  title: "Digital Marketing Agency in Mohanur | UDAYA MARKETING",
  description: "UDAYA MARKETING is the leading digital marketing company in Mohanur. Scale your business with local SEO, Google Ads, Meta Ads, web design, and custom digital marketing solutions for sugar mills, agrarian traders, and local brands.",
  alternates: {
    canonical: "https://udayamarketing.com/digital-marketing-agency-mohanur"
  },
  openGraph: {
    title: "Digital Marketing Agency in Mohanur | UDAYA MARKETING",
    description: "Scale your Mohanur business with local SEO, Google Ads, Meta Ads, and web design. Growth built on metrics.",
    url: "https://udayamarketing.com/digital-marketing-agency-mohanur",
    images: [{ url: "/logo.png", alt: "Udaya Marketing Mohanur" }]
  }
};

export default function MohanurLocationPage() {
  const localServices = [
    { title: "Local SEO in Mohanur", desc: "Dominate search engine maps and list queries. Optimize your Google Business Profile to capture local agricultural and commercial traders.", link: "/services/local-seo" },
    { title: "Google Search & Display Ads", desc: "Launch high-converting search campaigns targeting local farmers, bulk product buyers, and regional distributors.", link: "/services/google-ads" },
    { title: "Meta Ads (Facebook & Instagram)", desc: "Build local community trust, showcase product grids, and generate qualified leads for consumer brands.", link: "/services/meta-ads" },
    { title: "Website & E-Commerce", desc: "Get custom-built Next.js websites or Shopify catalog storefronts optimized for fast mobile search speeds.", link: "/services/website-development" },
    { title: "Mobile App Development", desc: "Design and build responsive, native cross-platform iOS & Android mobile apps.", link: "/services/app-development" },
    { title: "Social Media Marketing", desc: "Manage your brand's organic feeds, design aesthetic promotional grids, and capture local audience attention.", link: "/services/social-media-marketing" },
    { title: "Branding & Visual Identity", desc: "Develop premium logos, product labels, packaging layouts, and guidelines that stand out in retail corridors.", link: "/services/branding" },
    { title: "Lead Generation Automation", desc: "Build automated pipeline intakes and sync digital inquiries directly into your sales CRM.", link: "/services/lead-generation" }
  ];

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "UDAYA MARKETING Mohanur",
    "url": "https://udayamarketing.com/digital-marketing-agency-mohanur",
    "logo": "https://udayamarketing.com/logo.png",
    "telephone": "+919208660866",
    "email": "hello@udayamarketing.com",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Mohanur",
      "addressRegion": "Tamil Nadu",
      "addressCountry": "India"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "11.0827",
      "longitude": "78.2707"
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
        "item": "https://udayamarketing.com/digital-marketing-agency-mohanur"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": "Mohanur",
        "item": "https://udayamarketing.com/digital-marketing-agency-mohanur"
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
            <span className="text-gray-600 font-semibold">Mohanur</span>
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
            in <span className="text-accent">Mohanur</span>
          </h1>
          <p className="text-muted text-lg md:text-xl font-light leading-relaxed max-w-3xl pt-2">
            UDAYA MARKETING helps sugar mills, agricultural product traders, and local retailers in Mohanur grow through advanced SEO, Google Business maps ranking, Meta Ads, and bespoke website design.
          </p>
        </div>
      </section>

      {/* Economic context focus */}
      <section className="bg-white border-y border-gray-100 py-20">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 text-2xl font-bold uppercase tracking-tight text-primary leading-tight">
            SUPPORTING MOHANUR'S SUGAR MILLS, AGRI-TRADE & RIVERFRONT CORRIDORS.
          </div>
          <div className="lg:col-span-7 space-y-6 text-muted text-base md:text-lg font-light leading-relaxed">
            <p>
              Located along the banks of the Cauvery, Mohanur represents a key agrarian gateway and sugar production center in Namakkal district. With regional industries supplying sugar products, poultry feed resources, and agricultural goods, shifting from traditional local brokers to national B2B search channels represents a massive scale opportunity.
            </p>
            <p>
              We construct local maps programs, deploy targeted B2B Google search ads to capture bulk supply buyers, and design e-commerce catalogs that command attention. We help Mohanur's industrial and retail enterprises establish digital funnels that capture high-intent inquiries.
            </p>
          </div>
        </div>
      </section>

      {/* Regional Services Grid */}
      <section className="max-w-7xl mx-auto px-6 space-y-16">
        <div className="space-y-4">
          <span className="text-xs uppercase tracking-widest font-bold text-accent font-mono">MOHANUR LOCAL BUSINESS</span>
          <h2 className="text-3xl md:text-5xl font-bold uppercase tracking-tight text-primary">
            Our Digital Marketing Services in Mohanur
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
            <span className="text-xs font-mono tracking-widest text-accent font-semibold uppercase">Mohanur Case Spotlight</span>
            <h3 className="text-2xl md:text-3xl font-bold uppercase tracking-tight text-primary leading-tight">
              Scaling E-commerce Sales for Regional Stores
            </h3>
            <p className="text-muted text-sm leading-relaxed font-light">
              See how we built a regional e-commerce catalog and scaled customer transactions with Meta dynamic product campaigns for Tamilnadu.shop, driving storefront orders.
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
        heading="SCALE YOUR MOHANUR BUSINESS"
        subheading="Request a local search audit to inspect your Google Maps presence and target keyword ranking."
        buttonText="Get a Strategy Audit"
      />
    </div>
  );
}
