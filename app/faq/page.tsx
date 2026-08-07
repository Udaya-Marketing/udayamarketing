import FAQAccordion from "@/components/FAQAccordion";
import CTA from "@/components/CTA";

export default function FAQPage() {
  const generalFaqs = [
    {
      question: "What does UDAYA MARKETING do?",
      answer: "We are a full-service growth marketing partner. We combine marketing strategy, conversion-rate optimized websites, paid media execution (Meta, Google, LinkedIn Ads), and analytics attribution setup to scale business leads and sales."
    },
    {
      question: "Who do you work with?",
      answer: "We partner with ambitious startups looking to scale their customer acquisition, and established mid-market enterprises across real-estate, e-commerce, healthcare, and education sectors seeking reliable, transparent performance marketing."
    }
  ];

  const servicesFaqs = [
    {
      question: "Which marketing services do you provide?",
      answer: "Our primary services cover Digital Strategy, Paid Performance Campaigns, Search Engine Optimization (SEO), Social Media Management, Content Marketing, Visual Branding, Custom Landing Page Design, and Tracking Attribution audits."
    },
    {
      question: "Do you offer customized marketing packages?",
      answer: "Absolutely. We do not believe in cookie-cutter scopes. Every partnership begins with a baseline audit, after which we compile a customized team and deliverable roadmap focused entirely on your specific growth goals."
    }
  ];

  const processFaqs = [
    {
      question: "How does the onboarding process work?",
      answer: "Onboarding takes approximately 7-14 days. We run discovery calls, audit historical ad data, integrate tag tracking managers, and align on visual guides and target customer segments before launching any active budget."
    },
    {
      question: "How long does it take to see results?",
      answer: "Paid media campaigns (Meta/Google Ads) can generate lead metrics within 48-72 hours of launch. Organic search campaigns (SEO) and content authority hubs generally require 3-6 months to build sustainable traffic equity."
    }
  ];

  const pricingFaqs = [
    {
      question: "How much does digital marketing cost?",
      answer: "Pricing is dependent on project scope, target locations, and channel volumes. We structure clear fixed-fee project scopes for branding and web builds, and monthly retainers based on managed ad spend limits for performance media."
    },
    {
      question: "Do you offer monthly retainers?",
      answer: "Yes, we work on transparent monthly retainer contracts for continuous performance marketing, ongoing SEO management, and active social media creation. Retainers have zero hidden fees and carry 30-day notice periods."
    }
  ];

  return (
    <div className="space-y-24 md:space-y-32 pb-0">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 pt-12 md:pt-20">
        <div className="space-y-8 max-w-4xl">
          <span className="text-xs uppercase tracking-widest font-extrabold text-accent bg-accent/5 px-3 py-1.5 rounded-none inline-block">
            FREQUENT QUESTIONS
          </span>
          <h1 className="text-4xl md:text-7xl font-bold uppercase tracking-tight leading-[0.95] text-primary">
            QUESTIONS, <br />
            <span className="text-accent">ANSWERED.</span>
          </h1>
          <p className="text-muted text-lg md:text-xl font-light leading-relaxed max-w-2xl pt-2">
            Find answers to commonly asked questions about our marketing methodologies, service execution models, onboarding timelines, and retainer pricing structures.
          </p>
        </div>
      </section>

      {/* Accordion Lists by Category */}
      <section className="max-w-7xl mx-auto px-6 space-y-20">
        {/* General */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <h2 className="text-xl font-bold uppercase tracking-tight text-primary border-l-2 border-accent pl-4">
              01 — GENERAL INFO
            </h2>
          </div>
          <div className="lg:col-span-8">
            <FAQAccordion items={generalFaqs} />
          </div>
        </div>

        {/* Services */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <h2 className="text-xl font-bold uppercase tracking-tight text-primary border-l-2 border-accent pl-4">
              02 — OUR SERVICES
            </h2>
          </div>
          <div className="lg:col-span-8">
            <FAQAccordion items={servicesFaqs} />
          </div>
        </div>

        {/* Process */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <h2 className="text-xl font-bold uppercase tracking-tight text-primary border-l-2 border-accent pl-4">
              03 — THE WORK PROCESS
            </h2>
          </div>
          <div className="lg:col-span-8">
            <FAQAccordion items={processFaqs} />
          </div>
        </div>

        {/* Pricing */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <h2 className="text-xl font-bold uppercase tracking-tight text-primary border-l-2 border-accent pl-4">
              04 — FEES & RETAINERS
            </h2>
          </div>
          <div className="lg:col-span-8">
            <FAQAccordion items={pricingFaqs} />
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTA
        heading="STILL HAVE QUESTIONS?"
        subheading="Get a direct response from our strategy team regarding your campaign goals."
        buttonText="Ask an Expert"
      />
    </div>
  );
}
