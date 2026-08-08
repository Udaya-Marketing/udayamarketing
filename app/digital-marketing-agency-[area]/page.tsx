import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, ChevronRight, CheckCircle2 } from "lucide-react";
import { areasList } from "@/data/localSeo";
import CTA from "@/components/CTA";

export async function generateStaticParams() {
  // Generate static pages for all areas except the main 3 which have custom directories
  const dynamicAreas = areasList.filter(
    (a) => a.key !== "chennai" && a.key !== "namakkal" && a.key !== "karur"
  );
  return dynamicAreas.map((a) => ({
    area: a.key
  }));
}

interface LocationPageProps {
  params: Promise<{
    area: string;
  }>;
}

export async function generateMetadata({ params }: LocationPageProps) {
  const { area } = await params;
  const info = areasList.find((a) => a.key === area);

  if (!info) {
    return {
      title: "Location Not Found"
    };
  }

  const capitalizedArea = info.name;
  return {
    title: `Digital Marketing Agency in ${capitalizedArea} | UDAYA MARKETING`,
    description: `UDAYA MARKETING is the leading digital marketing company in ${capitalizedArea}. Scale your business with local SEO, Google Ads, Meta Ads, web design, and custom Next.js solutions for local brands in the ${info.district} district corridor.`,
    alternates: {
      canonical: `https://udayamarketing.com/digital-marketing-agency-${area}`
    },
    openGraph: {
      title: `Digital Marketing Agency in ${capitalizedArea} | UDAYA MARKETING`,
      description: `Scale your business in ${capitalizedArea} with local SEO, Google Ads, Meta Ads, and web design. Growth built on metrics.`,
      url: `https://udayamarketing.com/digital-marketing-agency-${area}`,
      images: [{ url: "/logo.png", alt: `Udaya Marketing ${capitalizedArea}` }]
    }
  };
}

export default async function LocationPage({ params }: LocationPageProps) {
  const { area } = await params;
  const info = areasList.find((a) => a.key === area);

  if (!info) {
    notFound();
  }

  const capitalizedArea = info.name;
  const districtName = info.district || "Namakkal";

  const localServices = [
    { title: `SEO Services in ${capitalizedArea}`, desc: `Rank at the top of local Google searches. Optimize your business profile and capture regional search queries in ${capitalizedArea}.`, link: "/services/local-seo" },
    { title: `Google Ads & PPC in ${capitalizedArea}`, desc: `Launch high-performance search campaigns targeting active commercial buyers in the ${districtName} region.`, link: "/services/google-ads" },
    { title: `Meta Ads (Facebook & Instagram)`, desc: `Build social authority, design high-converting visual ads, and scale qualified customer inquiries in ${capitalizedArea}.`, link: "/services/meta-ads" },
    { title: "Website & App Development", desc: "Build blazing-fast, mobile-responsive business websites and custom systems optimized for search rankings.", link: "/services/website-development" },
    { title: "Social Media Marketing", desc: "Manage your organic pages, design editorial grids, and run local brand awareness programs.", link: "/services/social-media-marketing" },
    { title: "Lead Generation Automation", desc: "Build automated capture systems that turn local attention into qualified business pipelines.", link: "/services/lead-generation" }
  ];

  // Specific economic context text based on district
  let economicContextText = "";
  if (districtName === "Namakkal") {
    economicContextText = `${capitalizedArea} is situated within the high-growth poultry farming, transport fleet logistics, and industrial vehicle bodybuilding corridor of Namakkal district. Scaling B2B inquiries and local trade here requires structured search visibility, active map rankings, and optimized ad delivery to connect with partners and distributors nationally.`;
  } else if (districtName === "Karur") {
    economicContextText = `${capitalizedArea} is positioned inside the prominent home textiles manufacturing, export, and handloom weaving corridor of Karur district. Reaching global corporate importers and local buyers requires modern digital product catalogs, search engine optimization, and targeted advertising strategies.`;
  } else {
    economicContextText = `As a key commercial hub in the area, ${capitalizedArea} relies on growing local retail showrooms and trade. Building organic search engine visibility ensures your business captures local customer intent before the competition.`;
  }

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": `UDAYA MARKETING ${capitalizedArea}`,
    "url": `https://udayamarketing.com/digital-marketing-agency-${area}`,
    "logo": "https://udayamarketing.com/logo.png",
    "telephone": "+919208660866",
    "email": "hello@udayamarketing.com",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": capitalizedArea,
      "addressRegion": "Tamil Nadu",
      "addressCountry": "India"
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
        "item": `https://udayamarketing.com/digital-marketing-agency-${area}`
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": capitalizedArea,
        "item": `https://udayamarketing.com/digital-marketing-agency-${area}`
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
            <span className="text-gray-600 font-semibold">{capitalizedArea}</span>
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
            in <span className="text-accent">{capitalizedArea}</span>
          </h1>
          <p className="text-muted text-lg md:text-xl font-light leading-relaxed max-w-3xl pt-2">
            UDAYA MARKETING is a premium digital agency serving businesses in {capitalizedArea} with local SEO, Google Search campaigns, high-converting social media ads, visual branding, and mobile apps.
          </p>
        </div>
      </section>

      {/* Economic Context Section */}
      <section className="bg-white border-y border-gray-100 py-20">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 text-2xl font-bold uppercase tracking-tight text-primary leading-tight">
            SUPPORTING LOCAL COMMERCE, INDUSTRIAL GROWTH & TEXTILE CORRIDORS.
          </div>
          <div className="lg:col-span-7 space-y-6 text-muted text-base md:text-lg font-light leading-relaxed">
            <p>{economicContextText}</p>
            <p>
              By aligning your organic page indexing with targeted local queries, we help your business build a predictable source of qualified inquiries. We manage ad creatives, configure conversion pixels, and set up clear analytics so you can focus on scale.
            </p>
          </div>
        </div>
      </section>

      {/* Regional Services Grid */}
      <section className="max-w-7xl mx-auto px-6 space-y-16">
        <div className="space-y-4">
          <span className="text-xs uppercase tracking-widest font-bold text-accent font-mono">{capitalizedArea.toUpperCase()} BUSINESS SOLUTIONS</span>
          <h2 className="text-3xl md:text-5xl font-bold uppercase tracking-tight text-primary">
            Our Digital Services in {capitalizedArea}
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

      {/* Internal Linking Directory Navigation Helper */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="bg-gray-50 border border-gray-150 p-8 space-y-4">
          <h3 className="text-xs uppercase font-mono tracking-widest text-gray-400 font-bold">More Hubs in {districtName} district</h3>
          <div className="flex flex-wrap gap-4 text-xs font-semibold uppercase">
            {areasList
              .filter((a) => a.district === districtName && a.key !== area)
              .map((a) => (
                <Link
                  key={a.key}
                  href={`/digital-marketing-agency-${a.key}`}
                  className="text-primary hover:text-accent transition-colors"
                >
                  {a.name} Hub →
                </Link>
              ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTA
        heading={`GROW YOUR BUSINESS IN ${capitalizedArea.toUpperCase()}`}
        subheading="Request a campaign strategy audit to analyze your local search visibility and organic reach options."
        buttonText={`Launch in ${capitalizedArea}`}
      />
    </div>
  );
}
