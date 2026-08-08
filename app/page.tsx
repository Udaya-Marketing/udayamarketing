import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronRight, TrendingUp } from "lucide-react";
import { projects } from "@/data/projects";
import { testimonials } from "@/data/testimonials";
import ProjectCard from "@/components/ProjectCard";
import Testimonial from "@/components/Testimonial";
import CTA from "@/components/CTA";

export default function HomePage() {
  const homeProjects = projects.slice(0, 3);
  const homeTestimonials = testimonials.slice(0, 3);

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "UDAYA MARKETING",
    "url": "https://udayamarketing.com",
    "logo": "https://udayamarketing.com/logo.png",
    "tagline": "GROW WITH PURPOSE",
    "sameAs": [
      "https://instagram.com",
      "https://facebook.com",
      "https://linkedin.com",
      "https://youtube.com"
    ]
  };

  const principles = [
    {
      title: "Strategy First",
      description: "Every campaign begins with a clear business objective. We align target channels with your bottom line."
    },
    {
      title: "Creative That Connects",
      description: "Ideas designed to make people stop, notice and remember. We stand out in cluttered digital feeds."
    },
    {
      title: "Performance Driven",
      description: "Every important decision is backed by data. We constantly refine campaigns to maximize efficiency."
    },
    {
      title: "Built For Growth",
      description: "Strategies designed to evolve with your business. We set up foundations that scale as you grow."
    }
  ];

  const processes = [
    { number: "01", name: "Discover", desc: "Understand your business, audience, competitors and goals." },
    { number: "02", name: "Strategize", desc: "Develop the positioning, marketing strategy and growth roadmap." },
    { number: "03", name: "Create", desc: "Build campaigns, content, creative assets and digital experiences." },
    { number: "04", name: "Launch", desc: "Deploy campaigns across relevant channels." },
    { number: "05", name: "Optimize", desc: "Analyze results and continuously improve performance." },
    { number: "06", name: "Scale", desc: "Double down on what works and create sustainable growth." }
  ];

  const serviceCategories = [
    {
      number: "01",
      name: "Performance Marketing",
      desc: "Reach active buyers and scale customer acquisition with high-impact ad campaigns.",
      details: "Google Search Ads · Display Ads · Shopping Ads · YouTube Ads · Facebook Ads · Instagram Ads · Lead Generation · Retargeting",
      link: "/services/performance-marketing"
    },
    {
      number: "02",
      name: "SEO & Organic Growth",
      desc: "Drive intent-driven organic traffic that converts into long-term customer equity.",
      details: "Technical SEO · Local SEO · E-commerce SEO · On-Page Content · Google Business Profile Optimizations",
      link: "/services/seo"
    },
    {
      number: "03",
      name: "Social Media Marketing",
      desc: "Build active communities, engage customer bases, and capture brand recognition.",
      details: "Facebook Marketing · Instagram Marketing · YouTube Marketing · Social Media Management · Content Strategy · Influencer Collabs",
      link: "/services/social-media-marketing"
    },
    {
      number: "04",
      name: "Website & App Development",
      desc: "Design blazing-fast, custom websites and mobile apps built for search rankings and conversions.",
      details: "Business Websites · Custom iOS & Android Apps · Shopify Storefronts · Next.js Web Apps · Flutter & React Native App Dev",
      link: "/services/website-development"
    },
    {
      number: "05",
      name: "E-commerce Growth",
      desc: "Optimize storefronts to capture sales, sync inventory feeds, and scale transaction volumes.",
      details: "E-commerce Builds · Product Page SEO · Google Shopping Ads · Meta Catalog Ads · Conversion Optimization · Retargeting Flows",
      link: "/services/ecommerce-development"
    },
    {
      number: "06",
      name: "Branding & Creative",
      desc: "Build visually premium identity systems that command recognition and trust.",
      details: "Brand Strategy · Logo Design · Visual Guidelines · Social Media Creatives · Marketing Video edits · Motion Graphics · Copywriting",
      link: "/services/branding"
    }
  ];

  return (
    <div className="space-y-24 md:space-y-36 pb-0">
      {/* JSON-LD Organization Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />

      {/* 1. Hero Section */}
      <section className="max-w-7xl mx-auto px-6 pt-12 md:pt-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Side Info */}
        <div className="lg:col-span-7 space-y-8">
          <div className="space-y-4">
            <span className="text-xs uppercase tracking-widest font-extrabold text-accent bg-accent/5 px-3 py-1.5 rounded-none inline-block">
              DIGITAL MARKETING AGENCY
            </span>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold uppercase tracking-tight leading-[0.95] text-primary">
              Digital Marketing Agency <br />
              in <span className="text-accent">Chennai, Namakkal, Karur & Mohanur</span>
            </h1>
          </div>

          <p className="text-muted text-lg md:text-xl font-light leading-relaxed max-w-xl">
            UDAYA MARKETING helps businesses grow through SEO, Meta Ads, Google Ads, social media marketing, website development, e-commerce solutions, branding and performance marketing.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-2">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center space-x-2 px-8 py-4 bg-primary text-white text-sm font-semibold hover:bg-accent transition-colors group"
            >
              <span>Start a Project</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center justify-center space-x-2 px-8 py-4 bg-transparent border border-gray-200 text-primary text-sm font-semibold hover:bg-gray-50 transition-colors"
            >
              <span>Explore Our Services</span>
            </Link>
          </div>
        </div>

        {/* Right Side Composition */}
        <div className="lg:col-span-5 relative w-full aspect-square max-w-md mx-auto bg-white border border-gray-150 p-8 flex flex-col justify-between shadow-xs">
          {/* Subtle line background grid */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#f3f4f6_1px,transparent_1px),linear-gradient(to_bottom,#f3f4f6_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none opacity-40"></div>

          <div className="relative z-10 flex items-center justify-between border-b border-gray-100 pb-4">
            <span className="text-xs font-mono uppercase tracking-widest text-gray-400 font-semibold">Campaign Metrics</span>
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
          </div>

          {/* Large display metric */}
          <div className="relative z-10 space-y-1 my-6">
            <span className="text-[10px] uppercase font-mono tracking-widest text-gray-400 font-bold block">conversion ROAS</span>
            <div className="flex items-baseline space-x-2">
              <span className="text-5xl font-extrabold tracking-tight font-display text-primary">3.2X</span>
              <span className="text-xs text-emerald-500 font-semibold flex items-center">
                <TrendingUp className="w-3.5 h-3.5 mr-0.5" /> +24% vs last mo
              </span>
            </div>
          </div>

          {/* Decorative grid graph */}
          <div className="relative z-10 h-28 w-full border-b border-l border-gray-100 flex items-end justify-between px-2 pb-1 bg-gray-50/40">
            <div className="w-3/12 h-[20%] bg-gray-200"></div>
            <div className="w-3/12 h-[45%] bg-gray-300"></div>
            <div className="w-3/12 h-[68%] bg-primary/20"></div>
            <div className="w-3/12 h-[92%] bg-accent"></div>
          </div>

          {/* Footer list */}
          <div className="relative z-10 grid grid-cols-2 gap-4 pt-4 border-t border-gray-100 mt-6 text-xs text-gray-500 font-mono">
            <div>
              <p className="text-gray-400">CTR RATE</p>
              <p className="font-semibold text-primary">4.85%</p>
            </div>
            <div>
              <p className="text-gray-400">QUALIFIED LEADS</p>
              <p className="font-semibold text-primary">12.4K</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Trust / Intro Section */}
      <section className="bg-white border-y border-gray-100 py-20">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 text-2xl md:text-3xl font-bold uppercase tracking-tight text-primary leading-tight">
            MARKETING ISN'T JUST ABOUT BEING SEEN.<br />
            <span className="text-accent">IT'S ABOUT BEING REMEMBERED.</span>
          </div>
          <div className="lg:col-span-7 space-y-6 text-muted text-base md:text-lg font-light leading-relaxed">
            <p>
              In modern marketing, screaming louder doesn't work. To build real traction in competitive markets like Chennai, Namakkal, Karur, and Mohanur, your campaigns must combine strategic market insights with custom-designed visual assets and precise search optimizations.
            </p>
            <p>
              At Udaya Marketing, we serve as your dedicated growth agency. We bridge the gap between creative visual content and data-driven ad operations, setting up permanent tracking attribution matrices that prove your marketing investments directly capture qualified leads and store transactions.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Restructured Services Section */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div className="space-y-4">
            <span className="text-xs uppercase tracking-widest font-bold text-accent">WHAT WE DO</span>
            <h2 className="text-3xl md:text-5xl font-bold uppercase tracking-tight leading-none text-primary">
              Everything You Need to Grow Online
            </h2>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center space-x-2 text-sm font-semibold uppercase tracking-wider text-primary hover:text-accent transition-colors pt-4 md:pt-0"
          >
            <span>All Services</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {serviceCategories.map((category) => (
            <div
              key={category.number}
              className="bg-white border border-gray-150 p-8 flex flex-col justify-between hover:border-accent/40 transition-premium min-h-[300px] group"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-sm text-gray-400 group-hover:text-accent transition-colors font-medium">
                    {category.number}
                  </span>
                </div>
                <h3 className="text-xl font-bold uppercase tracking-tight text-primary">
                  {category.name}
                </h3>
                <p className="text-muted text-xs leading-relaxed font-light">
                  {category.desc}
                </p>
                <p className="text-primary font-mono text-[10px] uppercase tracking-wider pt-2 border-t border-gray-50 leading-relaxed font-semibold">
                  {category.details}
                </p>
              </div>
              <div className="pt-6">
                <Link
                  href={category.link}
                  className="inline-flex items-center space-x-2 text-xs font-semibold uppercase tracking-wider text-primary group-hover:text-accent transition-colors"
                >
                  <span>Explore Category</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Why Udaya Section */}
      <section className="bg-primary text-white py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 space-y-16">
          <div className="space-y-4 max-w-4xl">
            <span className="text-xs uppercase tracking-widest font-bold text-accent">WHY UDAYA?</span>
            <h2 className="text-4xl md:text-6xl font-bold uppercase tracking-tight leading-none">
              WE DON'T JUST RUN CAMPAIGNS.<br />
              <span className="text-accent">WE BUILD GROWTH SYSTEMS.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pt-8 border-t border-white/10">
            {principles.map((pr, idx) => (
              <div key={pr.title} className="space-y-4">
                <span className="font-mono text-xs text-accent font-semibold">0{idx + 1}</span>
                <h3 className="text-lg font-bold uppercase tracking-tight text-white">{pr.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed font-light">{pr.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Process Section */}
      <section className="max-w-7xl mx-auto px-6 space-y-16">
        <div className="space-y-4">
          <span className="text-xs uppercase tracking-widest font-bold text-accent">HOW WE WORK</span>
          <h2 className="text-3xl md:text-5xl font-bold uppercase tracking-tight leading-none text-primary">
            OUR STRATEGIC ROADMAP.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-6 gap-6 relative">
          {processes.map((proc) => (
            <div
              key={proc.number}
              className="bg-white border border-gray-100 p-6 flex flex-col justify-between min-h-[200px] relative group hover:border-accent/30 transition-premium"
            >
              <div className="space-y-4">
                <span className="font-mono text-sm text-gray-300 group-hover:text-accent transition-colors font-medium">
                  {proc.number}
                </span>
                <h3 className="text-base font-bold uppercase tracking-tight text-primary">{proc.name}</h3>
                <p className="text-muted text-xs leading-relaxed font-light">{proc.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Selected Work Section */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div className="space-y-4">
            <span className="text-xs uppercase tracking-widest font-bold text-accent">SELECTED WORK</span>
            <h2 className="text-3xl md:text-5xl font-bold uppercase tracking-tight leading-none text-primary">
              PROVING VALUE WITH RESULTS.
            </h2>
          </div>
          <Link
            href="/work"
            className="inline-flex items-center space-x-2 text-sm font-semibold uppercase tracking-wider text-primary hover:text-accent transition-colors pt-4 md:pt-0"
          >
            <span>All Projects</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {homeProjects.map((project) => (
            <ProjectCard
              key={project.slug}
              slug={project.slug}
              clientName={project.clientName}
              industry={project.industry}
              title={project.title}
              services={project.services}
              shortResult={project.shortResult}
              imageUrl={project.imageUrl}
            />
          ))}
        </div>
      </section>

      {/* 7. Results Section */}
      <section className="bg-white border-y border-gray-100 py-24">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-4 space-y-4">
            <span className="text-xs uppercase tracking-widest font-bold text-accent">PERFORMANCE METRICS</span>
            <h2 className="text-3xl md:text-4xl font-bold uppercase tracking-tight leading-none text-primary">
              RESULTS THAT SPEAK.
            </h2>
            <p className="text-muted text-sm font-light leading-relaxed">
              These illustrative placeholders represent typical outcomes mapped across client partnerships and industry campaigns.
            </p>
          </div>

          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8">
            <div className="space-y-2 border-l border-gray-150 pl-6">
              <p className="text-4xl md:text-5xl font-extrabold tracking-tight text-primary font-display">10+</p>
              <p className="text-xs uppercase font-mono tracking-widest text-gray-400 font-semibold">Industries</p>
            </div>
            <div className="space-y-2 border-l border-gray-150 pl-6">
              <p className="text-4xl md:text-5xl font-extrabold tracking-tight text-primary font-display">50+</p>
              <p className="text-xs uppercase font-mono tracking-widest text-gray-400 font-semibold">Campaigns</p>
            </div>
            <div className="space-y-2 border-l border-gray-150 pl-6">
              <p className="text-4xl md:text-5xl font-extrabold tracking-tight text-primary font-display">100K+</p>
              <p className="text-xs uppercase font-mono tracking-widest text-gray-400 font-semibold">Leads Generated</p>
            </div>
            <div className="space-y-2 border-l border-gray-150 pl-6">
              <p className="text-4xl md:text-5xl font-extrabold tracking-tight text-primary font-display">3X+</p>
              <p className="text-xs uppercase font-mono tracking-widest text-gray-400 font-semibold">Average Growth</p>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Testimonials Section */}
      <section className="max-w-7xl mx-auto px-6 space-y-16">
        <div className="space-y-4">
          <span className="text-xs uppercase tracking-widest font-bold text-accent">WHAT OUR CLIENTS SAY</span>
          <h2 className="text-3xl md:text-5xl font-bold uppercase tracking-tight leading-none text-primary">
            PARTNERSHIP FEEDBACK.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {homeTestimonials.map((t, index) => (
            <Testimonial
              key={index}
              quote={t.quote}
              author={t.author}
              role={t.role}
              company={t.company}
              industry={t.industry}
            />
          ))}
        </div>
      </section>

      {/* 8.5 Service Locations Section */}
      <section className="max-w-7xl mx-auto px-6 py-4">
        <div className="bg-gray-50 border border-gray-150 p-8 md:p-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-3">
            <span className="text-[10px] uppercase font-mono tracking-widest text-accent font-extrabold">CHENNAI HUB</span>
            <h3 className="text-xl font-bold uppercase tracking-tight text-primary">SaaS, IT & Automotive</h3>
            <p className="text-muted text-xs leading-relaxed font-light">
              Enterprise SEO, Next.js web applications, mobile app development, and high-performance advertising setups for Chennai tech startups and brands.
            </p>
            <div className="pt-2">
              <Link href="/digital-marketing-agency-chennai" className="text-xs uppercase font-mono tracking-wider font-semibold text-primary hover:text-accent transition-colors">
                Explore Chennai Services →
              </Link>
            </div>
          </div>
          <div className="space-y-3 border-t md:border-t-0 md:border-l border-gray-200 pt-8 md:pt-0 md:pl-8">
            <span className="text-[10px] uppercase font-mono tracking-widest text-accent font-extrabold">NAMAKKAL HUB</span>
            <h3 className="text-xl font-bold uppercase tracking-tight text-primary">Logistics & Poultry Feed</h3>
            <p className="text-muted text-xs leading-relaxed font-light">
              B2B Google search ads, maps SEO, review campaigns, and custom catalogs built for logistics operators and manufacturers.
            </p>
            <div className="pt-2">
              <Link href="/digital-marketing-agency-namakkal" className="text-xs uppercase font-mono tracking-wider font-semibold text-primary hover:text-accent transition-colors">
                Explore Namakkal Services →
              </Link>
            </div>
          </div>
          <div className="space-y-3 border-t lg:border-t-0 lg:border-l border-gray-200 pt-8 lg:pt-0 lg:pl-8">
            <span className="text-[10px] uppercase font-mono tracking-widest text-accent font-extrabold">KARUR HUB</span>
            <h3 className="text-xl font-bold uppercase tracking-tight text-primary">Textiles & Manufacturing</h3>
            <p className="text-muted text-xs leading-relaxed font-light">
              Export buyer search optimization, Food Delivery Platform setups, catalog ad testing, and global brand visibility systems.
            </p>
            <div className="pt-2">
              <Link href="/digital-marketing-agency-karur" className="text-xs uppercase font-mono tracking-wider font-semibold text-primary hover:text-accent transition-colors">
                Explore Karur Services →
              </Link>
            </div>
          </div>
          <div className="space-y-3 border-t lg:border-t-0 lg:border-l border-gray-200 pt-8 lg:pt-0 lg:pl-8">
            <span className="text-[10px] uppercase font-mono tracking-widest text-accent font-extrabold">MOHANUR HUB</span>
            <h3 className="text-xl font-bold uppercase tracking-tight text-primary">Sugar & Agri-Trade</h3>
            <p className="text-muted text-xs leading-relaxed font-light">
              Local search maps setups, Google search ads, catalog marketing, and regional B2B growth funnels for sugar mills and traders.
            </p>
            <div className="pt-2">
              <Link href="/digital-marketing-agency-mohanur" className="text-xs uppercase font-mono tracking-wider font-semibold text-primary hover:text-accent transition-colors">
                Explore Mohanur Services →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 9. CTA Section */}
      <CTA />
    </div>
  );
}
