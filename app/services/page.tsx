import Link from "next/link";
import { Metadata } from "next";
import { ArrowRight, Compass, Share2, TrendingUp, Search, FileText, Layers, Image as ImageIcon, Laptop, MousePointer, UserPlus, BarChart3, Users, LucideIcon, Smartphone } from "lucide-react";
import { services } from "@/data/services";
import SectionHeading from "@/components/SectionHeading";
import CTA from "@/components/CTA";

export const metadata: Metadata = {
  title: "Digital Marketing Services | UDAYA MARKETING",
  description: "Explore our comprehensive suite of SEO, Paid Search, Social Ads, Web Design, and custom lead generation systems built to scale businesses.",
  alternates: {
    canonical: "https://udayamarketing.com/services"
  },
  openGraph: {
    title: "Digital Marketing Services | UDAYA MARKETING",
    description: "Explore our comprehensive suite of SEO, Paid Search, Social Ads, Web Design, and custom lead generation systems built to scale businesses.",
    url: "https://udayamarketing.com/services"
  }
};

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
  Smartphone
};

export default function ServicesPage() {
  return (
    <div className="space-y-24 md:space-y-32 pb-0">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 pt-12 md:pt-20">
        <div className="space-y-8 max-w-4xl">
          <span className="text-xs uppercase tracking-widest font-extrabold text-accent bg-accent/5 px-3 py-1.5 rounded-none inline-block">
            OUR SERVICES
          </span>
          <h1 className="text-4xl md:text-7xl font-bold uppercase tracking-tight leading-[0.95] text-primary">
            MARKETING BUILT <br />
            AROUND YOUR <span className="text-accent">GOALS.</span>
          </h1>
          <p className="text-muted text-lg md:text-xl font-light leading-relaxed max-w-2xl pt-2">
            From strategic consulting to day-to-day execution and analytics setup, we build custom marketing programs centered around your key business milestones.
          </p>
        </div>
      </section>

      {/* Services Grid with Detailed Deliverables */}
      <section className="max-w-7xl mx-auto px-6 space-y-16">
        <SectionHeading title="WHAT WE DELIVER" eyebrow="FULL SERVICE SUITE" />

        <div className="space-y-16">
          {services.map((service) => {
            const Icon = iconMap[service.iconName] || Compass;
            return (
              <div
                key={service.slug}
                className="bg-white border border-gray-150 p-8 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start hover:border-accent/30 transition-premium group"
              >
                {/* Header left */}
                <div className="lg:col-span-5 space-y-6">
                  <div className="flex items-center space-x-4">
                    <span className="font-mono text-sm text-gray-400 group-hover:text-accent transition-colors font-medium">
                      {service.number}
                    </span>
                    <Icon className="w-5 h-5 text-gray-400 group-hover:text-accent transition-colors" />
                  </div>
                  <div className="space-y-3">
                    <h3 className="text-2xl md:text-3xl font-bold uppercase tracking-tight text-primary leading-tight">
                      {service.title}
                    </h3>
                    <p className="text-muted text-sm md:text-base leading-relaxed font-light">
                      {service.description}
                    </p>
                  </div>
                  <div className="pt-2">
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex items-center space-x-2 text-sm font-semibold uppercase tracking-wider text-primary hover:text-accent transition-colors group-hover:translate-x-0.5"
                    >
                      <span>Service Details</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>

                {/* Deliverables right */}
                <div className="lg:col-span-7 bg-gray-50/50 p-6 md:p-8 border border-gray-100 space-y-4">
                  <h4 className="text-xs uppercase tracking-widest font-bold text-gray-400">What's Included</h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {service.deliverables.map((del) => (
                      <li key={del} className="flex items-start space-x-2 text-xs font-mono text-gray-500 font-semibold uppercase">
                        <span className="text-accent mt-0.5">•</span>
                        <span>{del}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <CTA />
    </div>
  );
}
