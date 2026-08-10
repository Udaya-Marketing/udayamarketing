import { notFound } from "next/navigation";
import Link from "next/link";
import { Metadata } from "next";
import { ArrowRight, ChevronRight, CheckCircle2, MapPin, Tag } from "lucide-react";
import { generateLocalSEOCombinations, areasList, servicesList, nichesList } from "@/data/localSeo";
import { services } from "@/data/services";
import CTA from "@/components/CTA";

// 1. Static parameter generator for all slugs (combinations + location portals)
export async function generateStaticParams() {
  const combinations = generateLocalSEOCombinations();
  const comboSlugs = combinations.map((c) => ({
    slug: c.slug
  }));

  const locationSlugs = areasList.map((a) => ({
    slug: `digital-marketing-agency-${a.key}`
  }));

  return [...comboSlugs, ...locationSlugs];
}

interface LocalSeoPageProps {
  params: Promise<{
    slug: string;
  }>;
}

// 2. Dynamic SEO metadata compiler
export async function generateMetadata({ params }: LocalSeoPageProps): Promise<Metadata> {
  const { slug } = await params;

  // Case A: Location Portal Page
  if (slug.startsWith("digital-marketing-agency-")) {
    const areaKey = slug.replace("digital-marketing-agency-", "");
    const info = areasList.find((a) => a.key === areaKey);

    if (!info) {
      return { title: "Location Not Found" };
    }

    const capitalizedArea = info.name;
    const titleText = `Digital Marketing Agency in ${capitalizedArea} | UDAYA MARKETING`;
    const descText = `UDAYA MARKETING is the leading digital marketing company in ${capitalizedArea}. Scale your business with local SEO, Google Ads, Meta Ads, web design, and custom Next.js solutions for local brands in the ${info.district} district corridor.`;

    return {
      title: titleText,
      description: descText,
      alternates: {
        canonical: `https://udayamarketing.com/digital-marketing-agency-${areaKey}`
      },
      openGraph: {
        title: titleText,
        description: descText,
        url: `https://udayamarketing.com/digital-marketing-agency-${areaKey}`,
        images: [{ url: "/logo.png", alt: `Udaya Marketing ${capitalizedArea}` }]
      },
      twitter: {
        card: "summary_large_image",
        title: titleText,
        description: descText,
        images: ["/logo.png"]
      }
    };
  }

  // Case B: Dynamic Local SEO Combination Page
  const combinations = generateLocalSEOCombinations();
  const comb = combinations.find((c) => c.slug === slug);

  if (!comb) {
    return {
      title: "Service Profile Not Found"
    };
  }

  const capitalizedService = comb.serviceName;
  const capitalizedNiche = comb.nicheName;
  const capitalizedArea = comb.areaName;
  const adj = comb.adjective.charAt(0).toUpperCase() + comb.adjective.slice(1);

  const titleText = comb.nicheKey === "all-businesses"
    ? `${adj} ${capitalizedService} in ${capitalizedArea} | UDAYA MARKETING`
    : `${adj} ${capitalizedNiche} ${capitalizedService} in ${capitalizedArea} | UDAYA MARKETING`;

  const descText = comb.nicheKey === "all-businesses"
    ? `Grow your company with ${comb.adjective} ${comb.serviceName.toLowerCase()} services in ${capitalizedArea}. UDAYA MARKETING delivers performance ads, web design, and SEO.`
    : `Scale your ${comb.nicheName.toLowerCase()} business with ${comb.adjective} ${comb.serviceName.toLowerCase()} in ${capitalizedArea}. UDAYA MARKETING creates lead systems and custom search campaigns.`;

  return {
    title: titleText,
    description: descText,
    alternates: {
      canonical: `https://udayamarketing.com/${slug}`
    },
    openGraph: {
      title: titleText,
      description: descText,
      url: `https://udayamarketing.com/${slug}`,
      images: [{ url: "/logo.png", alt: `Udaya Marketing ${capitalizedArea}` }]
    },
    twitter: {
      card: "summary_large_image",
      title: titleText,
      description: descText,
      images: ["/logo.png"]
    }
  };
}

// 3. Main Dynamic Renderer Component
export default async function LocalSeoLandingPage({ params }: LocalSeoPageProps) {
  const { slug } = await params;

  // ==========================================
  // CASE A: Render Location Portal Page
  // ==========================================
  if (slug.startsWith("digital-marketing-agency-")) {
    const areaKey = slug.replace("digital-marketing-agency-", "");
    const info = areasList.find((a) => a.key === areaKey);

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

    let economicContextText = "";
    if (areaKey === "chennai") {
      economicContextText = "Chennai is the IT, SaaS, and automotive manufacturing hub of South India. Dominate search listings, scale conversions across digital channels, and launch high-ROI performance advertising targeted to local and international business buyers.";
    } else if (areaKey === "namakkal") {
      economicContextText = "Namakkal stands as the major transport logistics vehicle bodybuilding and poultry feed center in South India. Scaling B2B inquiries here requires strong search visibility and structured lead acquisition maps.";
    } else if (areaKey === "karur") {
      economicContextText = "Karur is recognized as the major handloom fabric and home textiles manufacturing export capital of Tamil Nadu. Connect with global importers, showcase product catalogs online, and scale lead captures.";
    } else if (districtName === "Namakkal") {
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
      "url": `https://udayamarketing.com/digital-marketing-agency-${areaKey}`,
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
          "item": `https://udayamarketing.com/digital-marketing-agency-${areaKey}`
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": capitalizedArea,
          "item": `https://udayamarketing.com/digital-marketing-agency-${areaKey}`
        }
      ]
    };

    return (
      <div className="space-y-24 md:space-y-32 pb-0">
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
              <ChevronRight className="w-3.5 h-3.5 text-gray-300" />
              <span>Locations</span>
            </li>
            <li className="flex items-center space-x-2">
              <ChevronRight className="w-3.5 h-3.5 text-gray-300" />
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
                .filter((a) => a.district === districtName && a.key !== areaKey)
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

  // ==========================================
  // CASE B: Render Dynamic Local SEO Combination
  // ==========================================
  const combinations = generateLocalSEOCombinations();
  const comb = combinations.find((c) => c.slug === slug);

  if (!comb) {
    notFound();
  }

  const capitalizedService = comb.serviceName;
  const capitalizedNiche = comb.nicheName;
  const capitalizedArea = comb.areaName;
  const adjective = comb.adjective.charAt(0).toUpperCase() + comb.adjective.slice(1);

  const areaMeta = areasList.find((a) => a.key === comb.areaKey);
  const serviceMeta = servicesList.find((s) => s.key === comb.serviceKey);
  const nicheMeta = nichesList.find((n) => n.key === comb.nicheKey);

  const headingText = comb.nicheKey === "all-businesses"
    ? `${adjective} ${capitalizedService} in ${capitalizedArea}`
    : `${adjective} ${capitalizedService} for ${capitalizedNiche} in ${capitalizedArea}`;

  // Tailored regional industry description hooks
  const currentAreaInfo = areasList.find((a) => a.key === comb.areaKey);
  const district = currentAreaInfo?.district;

  let economicContextText = "";
  if (comb.areaKey === "chennai") {
    economicContextText = "Chennai is the IT, SaaS, and automotive manufacturing hub of South India. Dominate search listings, scale conversions across digital channels, and launch high-ROI performance advertising targeted to local and international business buyers.";
  } else if (comb.areaKey === "namakkal") {
    economicContextText = "Namakkal stands as the major transport logistics vehicle bodybuilding and poultry feed center in South India. Scaling B2B inquiries here requires strong search visibility and structured lead acquisition maps.";
  } else if (comb.areaKey === "karur") {
    economicContextText = "Karur is recognized as the major handloom fabric and home textiles manufacturing export capital of Tamil Nadu. Connect with global importers, showcase product catalogs online, and scale lead captures.";
  } else if (district === "Namakkal") {
    economicContextText = `Located within the high-growth poultry farming and logistics transport corridor of Namakkal district, ${capitalizedArea} is a key trading hub. Dominate search engine listings, capture localized business inquiries, and scale operations.`;
  } else if (district === "Karur") {
    economicContextText = `Positioned inside the prominent textile weaving, manufacturing, and export corridor of Karur district, ${capitalizedArea} benefits from industrial and retail trading. Reach local buyers and corporate accounts with customized digital strategies.`;
  } else {
    economicContextText = `Dominate your local market and scale acquisitions in ${capitalizedArea} using competitive search engine visibility and dynamic advertising funnels.`;
  }

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": `UDAYA MARKETING ${capitalizedArea}`,
    "url": `https://udayamarketing.com/${slug}`,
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
        "name": "Services",
        "item": `https://udayamarketing.com/services/${serviceMeta?.key}`
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": capitalizedService,
        "item": `https://udayamarketing.com/${slug}`
      }
    ]
  };

  const mainServiceInfo = services.find((s) => s.slug === comb.serviceKey);
  const deliverables = mainServiceInfo
    ? mainServiceInfo.deliverables
    : [
        "Search Performance Optimizations",
        "Localized Lead Funnels",
        "High-Return Advertising Strategies",
        "Conversion Analytics & Reporting"
      ];

  return (
    <div className="space-y-24 md:space-y-36 pb-0">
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
          {serviceMeta && (
            <>
              <li className="flex items-center space-x-2">
                <ChevronRight className="w-3 h-3 text-gray-300" />
                <Link href="/services" className="hover:text-accent transition-colors">
                  Services
                </Link>
              </li>
              <li className="flex items-center space-x-2">
                <ChevronRight className="w-3 h-3 text-gray-300" />
                <Link href={`/services/${serviceMeta.key}`} className="hover:text-accent transition-colors">
                  {serviceMeta.name}
                </Link>
              </li>
            </>
          )}
          <li className="flex items-center space-x-2">
            <ChevronRight className="w-3 h-3 text-gray-300" />
            <span className="text-gray-600 font-semibold">{capitalizedArea}</span>
          </li>
        </ol>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 space-y-8">
        <div className="space-y-4 max-w-4xl">
          <span className="text-xs uppercase tracking-widest font-extrabold text-accent bg-accent/5 px-3 py-1.5 rounded-none inline-block">
            {comb.serviceName.toUpperCase()} · {comb.areaName.toUpperCase()}
          </span>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold uppercase tracking-tight leading-[0.95] text-primary">
            {headingText}
          </h1>
          <p className="text-muted text-lg md:text-xl font-light leading-relaxed max-w-3xl pt-2">
            Scale your search acquisition footprint and run hyper-targeted campaigns in {capitalizedArea} to turn digital attention into measurable sales.
          </p>
        </div>
      </section>

      {/* Corridor Context */}
      <section className="bg-white border-y border-gray-100 py-20">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 text-2xl font-bold uppercase tracking-tight text-primary leading-tight">
            CONNECTING {capitalizedNiche.toUpperCase()} WITH HIGH-VALUE CUSTOMERS IN {capitalizedArea.toUpperCase()}.
          </div>
          <div className="lg:col-span-7 space-y-6 text-muted text-base md:text-lg font-light leading-relaxed">
            <p>{economicContextText}</p>
            <p>
              By aligning your campaigns with regional search parameters, we target users searching specifically for your services. We install Server-Side tracking and configure clear web dashboards, giving you complete visibility into which channels yield the highest return on spend.
            </p>
          </div>
        </div>
      </section>

      {/* Deliverables */}
      <section className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5 space-y-6">
          <h2 className="text-3xl font-bold uppercase tracking-tight text-primary">
            CAMPAIGN SCOPE & FOCUS
          </h2>
          <p className="text-muted text-base leading-relaxed font-light">
            We build dedicated frameworks targeting local and national customer acquisition markers:
          </p>
          <div className="pt-4">
            <Link
              href="/contact"
              className="inline-flex items-center space-x-2 text-sm font-semibold uppercase tracking-wider text-accent hover:text-primary transition-colors"
            >
              <span>Talk to our Strategy Team</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
        <div className="lg:col-span-7 bg-white border border-gray-150 p-8 space-y-4">
          <ul className="space-y-4">
            {deliverables.map((del: string) => (
              <li key={del} className="flex items-start space-x-3 text-sm md:text-base font-semibold uppercase font-display text-primary">
                <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <span>{del}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Internal linking directory navigation helper */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="bg-gray-50 border border-gray-150 p-8 space-y-4">
          <h3 className="text-xs uppercase font-mono tracking-widest text-gray-400 font-bold">Other Service Locations</h3>
          <div className="flex flex-wrap gap-4 text-xs font-semibold uppercase">
            {areasList.filter((a) => a.key !== comb.areaKey).map((a) => (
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
        subheading={`Let's build a systematic campaign roadmap for your ${nicheMeta?.name.toLowerCase()} business.`}
        buttonText={`Launch Campaign in ${capitalizedArea}`}
      />
    </div>
  );
}
