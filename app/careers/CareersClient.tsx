"use client";

import Link from "next/link";
import { ArrowRight, MapPin, Briefcase, Calendar, CheckCircle2 } from "lucide-react";
import { jobs } from "@/data/jobs";
import SectionHeading from "@/components/SectionHeading";
import CTA from "@/components/CTA";
import { trackEvent } from "@/utils/analytics";

export default function CareersClient() {
  const perks = [
    { title: "Constant Learning", desc: "We run a structured training framework. You get direct mentorship, training allowances, and access to premium strategy courses." },
    { title: "Creative Freedom", desc: "We test concepts before rejecting them. If you have an idea for an ad angle or branding direction, we set up a sandbox to test it." },
    { title: "Empirical Standards", desc: "No office politics. We judge performance using actual analytics data, conversion charts, and clear deliverables objectives." },
    { title: "Sustainable Scale", desc: "We work on a hybrid structure that respects personal time. We want you focused, rested, and ready to create meaningful campaign wins." }
  ];

  return (
    <div className="space-y-24 md:space-y-32 pb-0">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 pt-12 md:pt-20">
        <div className="space-y-8 max-w-4xl">
          <span className="text-xs uppercase tracking-widest font-extrabold text-accent bg-accent/5 px-3 py-1.5 rounded-none inline-block">
            WE ARE HIRING
          </span>
          <h1 className="text-4xl md:text-7xl font-bold uppercase tracking-tight leading-[0.95] text-primary">
            BUILD THE FUTURE <br />
            OF MARKETING <span className="text-accent">WITH US.</span>
          </h1>
          <p className="text-muted text-lg md:text-xl font-light leading-relaxed max-w-2xl pt-2">
            We are always looking for curious minds, creative thinkers, and performance analysts who love solving complex marketing problems and growing client businesses.
          </p>
        </div>
      </section>

      {/* Why Udaya Perks Section */}
      <section className="max-w-7xl mx-auto px-6 space-y-16">
        <SectionHeading title="WHY WORK WITH UDAYA?" eyebrow="OUR WORK CULTURE" />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {perks.map((perk) => (
            <div key={perk.title} className="bg-white border border-gray-150 p-8 space-y-4 hover:border-accent/20 transition-premium">
              <h3 className="text-lg font-bold uppercase tracking-tight text-primary">{perk.title}</h3>
              <p className="text-muted text-sm leading-relaxed font-light">{perk.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Open Positions list */}
      <section className="max-w-7xl mx-auto px-6 space-y-16">
        <SectionHeading title="OPEN OPPORTUNITIES" eyebrow="JOIN OUR TEAM" />

        <div className="space-y-6">
          {jobs.map((job) => (
            <div
              key={job.id}
              className="bg-white border border-gray-100 p-8 hover:border-accent/30 transition-premium grid grid-cols-1 lg:grid-cols-12 gap-6 items-center group"
            >
              {/* Job title & metrics left */}
              <div className="lg:col-span-5 space-y-4">
                <h3 className="text-xl font-bold uppercase tracking-tight text-primary leading-tight">
                  {job.title}
                </h3>
                <div className="flex flex-wrap gap-4 text-xs font-mono text-gray-400">
                  <span className="flex items-center">
                    <MapPin className="w-3.5 h-3.5 mr-1 text-accent" /> {job.location}
                  </span>
                  <span className="flex items-center">
                    <Briefcase className="w-3.5 h-3.5 mr-1 text-accent" /> {job.type}
                  </span>
                  <span className="flex items-center">
                    <Calendar className="w-3.5 h-3.5 mr-1 text-accent" /> {job.experience}
                  </span>
                </div>
              </div>

              {/* Job summary middle */}
              <div className="lg:col-span-5">
                <p className="text-muted text-sm leading-relaxed font-light">
                  {job.description}
                </p>
              </div>

              {/* Apply action right */}
              <div className="lg:col-span-2 text-left lg:text-right">
                <Link
                  href={`/contact?role=${job.id}`}
                  onClick={() => trackEvent("job_apply_start", { role: job.title })}
                  className="w-full lg:w-auto inline-flex items-center justify-center space-x-2 py-3 px-6 bg-primary text-white text-xs font-semibold uppercase tracking-wider hover:bg-accent transition-colors duration-250"
                >
                  <span>Apply Now</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <CTA
        heading="DON'T SEE THE RIGHT ROLE?"
        subheading="Send us an open application explaining your unique skills and how you can help Udaya grow."
        buttonText="Send Open Application"
      />
    </div>
  );
}
