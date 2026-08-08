import { notFound } from "next/navigation";
import Link from "next/link";
import { Metadata } from "next";
import { ArrowRight, ChevronRight, CheckCircle2, MapPin, Tag } from "lucide-react";
import { generateLocalSEOCombinations, areasList, servicesList, nichesList } from "@/data/localSeo";
import CTA from "@/components/CTA";

export async function generateStaticParams() {
  const combinations = generateLocalSEOCombinations();
  return combinations.map((c) => ({
    slug: c.slug
  }));
}

interface LocalSeoPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({ params }: LocalSeoPageProps): Promise<Metadata> {
  const { slug } = await params;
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

export default async function LocalSeoLandingPage({ params }: LocalSeoPageProps) {
  const { slug } = await params;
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

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": `${capitalizedService} in ${capitalizedArea}`,
    "description": `Custom ${capitalizedService.toLowerCase()} solutions for ${capitalizedNiche.toLowerCase()} in ${capitalizedArea}.`,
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
        "name": "Locations",
        "item": `https://udayamarketing.com/digital-marketing-agency-${comb.areaKey}`
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": capitalizedArea,
        "item": `https://udayamarketing.com/digital-marketing-agency-${comb.areaKey}`
      },
      {
        "@type": "ListItem",
        "position": 4,
        "name": capitalizedService,
        "item": `https://udayamarketing.com/${slug}`
      }
    ]
  };

  const deliverables = [
    `${capitalizedService} Auditing & Local Mapping`,
    `Competitor share-of-search tracking in ${capitalizedArea}`,
    "Custom UI ad creatives and copy variants",
    "Server-side GA4 tag attribution setup",
    "Weekly budget and conversions optimization reports"
  ];

  return (
    <div className="space-y-24 md:space-y-32 pb-0">
      {/* JSON-LD Schemas */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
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
            <span className="text-gray-600 font-semibold">{capitalizedArea}</span>
          </li>
          <li className="flex items-center space-x-2">
            <ChevronRight className="w-3 h-3 text-gray-300" />
            <span className="text-gray-600 font-semibold">{capitalizedService}</span>
          </li>
        </ol>
      </nav>

      {/* Hero section */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="space-y-8 max-w-4xl">
          <div className="flex items-center space-x-3">
            <MapPin className="w-5 h-5 text-accent" />
            <span className="text-xs uppercase tracking-widest font-extrabold text-accent">
              LOCAL MARKETING HUB • {capitalizedArea.toUpperCase()}
            </span>
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold uppercase tracking-tight leading-[0.95] text-primary">
            {headingText}
          </h1>
          <p className="text-muted text-lg md:text-xl font-light leading-relaxed max-w-2xl pt-2">
            Scale your company with {adjective.toLowerCase()} {comb.serviceName.toLowerCase()} campaigns in {capitalizedArea}. We configure dedicated search, advertising, and creative systems built for local and national expansion.
          </p>
        </div>
      </section>

      {/* Regional context block */}
      <section className="bg-white border-y border-gray-100 py-20">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 text-2xl font-bold uppercase tracking-tight text-primary leading-tight">
            STRATEGIC POSITIONING FOR AMBITIOUS {nicheMeta?.name.toUpperCase()} IN {capitalizedArea.toUpperCase()}.
          </div>
          <div className="lg:col-span-7 space-y-6 text-muted text-base md:text-lg font-light leading-relaxed">
            <p>
              In {capitalizedArea} ({areaMeta?.tagline}), offline referrals alone are no longer enough to scale a business. As modern competitors launch visual pages and capture buyer searches on Google, having an optimized web footprint makes all the difference.
            </p>
            <p>
              {economicContextText} We align your visual branding layouts with intent-driven marketing tactics to turn web traffic into predictable inquiries and revenue.
            </p>
          </div>
        </div>
      </section>

      {/* Deliverables section */}
      <section className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-5 space-y-4">
          <h2 className="text-2xl font-bold uppercase tracking-tight text-primary">WHAT YOU RECEIVE</h2>
          <p className="text-muted text-sm leading-relaxed font-light">
            Every local campaign is custom-scoped and backed by standard analytics dashboards. We focus on acquisition return rather than vanity counts.
          </p>
          <div className="pt-2">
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
            {deliverables.map((del) => (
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
