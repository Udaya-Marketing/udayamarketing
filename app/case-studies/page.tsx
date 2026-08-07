import { caseStudies } from "@/data/caseStudies";
import CaseStudyCard from "@/components/CaseStudyCard";
import CTA from "@/components/CTA";

export default function CaseStudiesPage() {
  return (
    <div className="space-y-24 md:space-y-32 pb-0">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 pt-12 md:pt-20">
        <div className="space-y-8 max-w-4xl">
          <span className="text-xs uppercase tracking-widest font-extrabold text-accent bg-accent/5 px-3 py-1.5 rounded-none inline-block">
            CASE STUDIES
          </span>
          <h1 className="text-4xl md:text-7xl font-bold uppercase tracking-tight leading-[0.95] text-primary">
            THE STRATEGY <br />
            BEHIND THE <span className="text-accent">RESULTS.</span>
          </h1>
          <p className="text-muted text-lg md:text-xl font-light leading-relaxed max-w-2xl pt-2">
            Detailed breakdowns of our marketing campaigns. Review the actual business challenges, our execution roadmaps, and the metrics achieved.
          </p>
        </div>
      </section>

      {/* Case Studies Grid */}
      <section className="max-w-7xl mx-auto px-6 space-y-8">
        {caseStudies.map((study) => (
          <CaseStudyCard
            key={study.slug}
            slug={study.slug}
            clientName={study.clientName}
            industry={study.industry}
            title={study.title}
            challenge={study.challenge}
            results={study.results}
            imageUrl={study.imageUrl}
          />
        ))}
      </section>

      {/* CTA */}
      <CTA />
    </div>
  );
}
