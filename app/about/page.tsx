import Link from "next/link";
import { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import CTA from "@/components/CTA";

export const metadata: Metadata = {
  title: "About UDAYA MARKETING | Purpose-Driven Growth Partner",
  description: "Learn about UDAYA MARKETING's philosophy, story, and milestones. We combine creative brand styling with high-performance analytics workflows.",
  alternates: {
    canonical: "https://udayamarketing.com/about"
  },
  openGraph: {
    title: "About UDAYA MARKETING | Purpose-Driven Growth Partner",
    description: "Learn about UDAYA MARKETING's philosophy, story, and milestones. We combine creative brand styling with high-performance analytics workflows.",
    url: "https://udayamarketing.com/about"
  }
};

export default function AboutPage() {
  const values = [
    { title: "Purpose", desc: "Every marketing action must serve a broader, defined business objective. We do not believe in traffic for the sake of traffic." },
    { title: "Creativity", desc: "We push beyond templates to craft unique concepts that stand out, demand attention, and build authentic connections." },
    { title: "Transparency", desc: "Honest communication is core. We share real conversion rates, raw acquisition costs, and actual campaign metrics." },
    { title: "Performance", desc: "Decisions are driven by empirical data and user analytics. We iterate constantly to drive higher return on ad spend." },
    { title: "Curiosity", desc: "We continually test new channels, ad formats, and technological tools to keep our clients ahead of the market." },
    { title: "Growth", desc: "We design structures and campaigns to scale organically, ensuring our work matches your long-term business trajectory." }
  ];

  const milestones = [
    { year: "2022", title: "The Inception", desc: "UDAYA was founded to bridge the gap between creative visual storytelling and technical marketing analytics." },
    { year: "2023", title: "Scaling Up", desc: "Expanded core marketing services to include full server-side attribution tracking and custom landing page development." },
    { year: "2024", title: "Going Hybrid", desc: "Established operations in Namakkal, Tamil Nadu, shifting to a robust hybrid agency structure with national and local clients." },
    { year: "2026", title: "112+ Campaigns", desc: "Hit the milestone of delivering over 112 successful campaigns and serving 93+ clients globally with an average ROI of 3.5x returned." }
  ];

  return (
    <div className="space-y-24 md:space-y-32 pb-0">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 pt-12 md:pt-20">
        <div className="space-y-8 max-w-4xl">
          <span className="text-xs uppercase tracking-widest font-extrabold text-accent bg-accent/5 px-3 py-1.5 rounded-none inline-block">
            ABOUT UDAYA
          </span>
          <h1 className="text-4xl md:text-7xl font-bold uppercase tracking-tight leading-[0.95] text-primary">
            WE ARE UDAYA. <br />
            WE BUILD BRANDS <br className="hidden md:inline" />
            WITH <span className="text-accent">PURPOSE.</span>
          </h1>
          <p className="text-muted text-lg md:text-xl font-light leading-relaxed max-w-2xl pt-2">
            UDAYA MARKETING is a growth partner that combines strategy, creativity, technology, and performance analytics. We don't just run campaigns; we build sustainable systems that scale.
          </p>
        </div>
      </section>

      {/* Story & Philosophy */}
      <section className="bg-white border-y border-gray-100 py-20">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4">
            <h2 className="text-2xl font-bold uppercase tracking-tight text-primary">OUR STORY</h2>
          </div>
          <div className="lg:col-span-8 space-y-6 text-muted text-base md:text-lg font-light leading-relaxed">
            <p>
              Udaya Marketing was born out of a simple observation: most businesses were forced to choose between creative agencies who didn't understand conversion metrics, and performance brokers who didn't respect brand aesthetics.
            </p>
            <p>
              We believed there was a better way. By combining rigorous, data-driven analytics with premium, high-aesthetic branding, we could build campaigns that not only converted today but built brand value for tomorrow.
            </p>
            <p>
              From our offices in Namakkal, Tamil Nadu, we partner directly with ambitious startups and established local enterprises alike, building transparent growth systems that remove the guesswork from marketing.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="bg-white border border-gray-150 p-10 space-y-4 hover:border-accent/20 transition-premium">
          <span className="text-xs uppercase tracking-widest font-bold text-accent">OUR MISSION</span>
          <h3 className="text-2xl font-bold uppercase tracking-tight text-primary">
            To make meaningful marketing accessible to ambitious businesses.
          </h3>
          <p className="text-muted text-sm leading-relaxed font-light">
            We strip away the marketing jargon and fluff. We build clear, goal-oriented roadmaps that translate ad budgets directly into customer acquisitions, revenue, and brand equity.
          </p>
        </div>

        <div className="bg-white border border-gray-150 p-10 space-y-4 hover:border-accent/20 transition-premium">
          <span className="text-xs uppercase tracking-widest font-bold text-accent">OUR VISION</span>
          <h3 className="text-2xl font-bold uppercase tracking-tight text-primary">
            To become a trusted growth partner for brands navigating the digital world.
          </h3>
          <p className="text-muted text-sm leading-relaxed font-light">
            We aim to set a new standard for marketing agency transparency and visual excellence, showing that performance marketing can be both mathematically sound and aesthetically beautiful.
          </p>
        </div>
      </section>

      {/* Values Grid */}
      <section className="max-w-7xl mx-auto px-6 space-y-16">
        <SectionHeading title="OUR VALUES" eyebrow="WHAT GUIDES US" />
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {values.map((val) => (
            <div key={val.title} className="bg-white border border-gray-100 p-8 space-y-3 hover:border-accent/30 transition-premium">
              <h3 className="text-lg font-bold uppercase tracking-tight text-primary">{val.title}</h3>
              <p className="text-muted text-sm leading-relaxed font-light">{val.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Milestones / Journey */}
      <section className="max-w-7xl mx-auto px-6 space-y-16">
        <SectionHeading title="OUR JOURNEY" eyebrow="AGENCY MILESTONES" />

        <div className="relative border-l border-gray-200 ml-4 pl-8 md:pl-12 space-y-12 max-w-3xl">
          {milestones.map((mil) => (
            <div key={mil.year} className="relative">
              {/* Bullets */}
              <div className="absolute -left-[41px] md:-left-[57px] top-1.5 w-6 h-6 bg-white border-2 border-accent rounded-none flex items-center justify-center">
                <div className="w-2 h-2 bg-accent"></div>
              </div>
              <div className="space-y-2">
                <span className="font-mono text-sm font-bold text-accent">{mil.year}</span>
                <h3 className="text-xl font-bold uppercase tracking-tight text-primary">{mil.title}</h3>
                <p className="text-muted text-sm leading-relaxed font-light max-w-xl">{mil.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <CTA />
    </div>
  );
}
