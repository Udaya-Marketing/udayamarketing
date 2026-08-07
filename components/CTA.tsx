"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { trackEvent } from "@/utils/analytics";

interface CTAProps {
  heading?: string;
  subheading?: string;
  buttonText?: string;
}

export default function CTA({
  heading = "READY TO GROW WITH PURPOSE?",
  subheading = "Let's turn your next marketing challenge into your next growth opportunity.",
  buttonText = "Start a Conversation"
}: CTAProps) {
  return (
    <section className="bg-primary text-white py-24 md:py-32 relative overflow-hidden border-t border-white/5">
      {/* Decorative accent shape */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-6 text-center relative z-10 space-y-8">
        {/* Accent line */}
        <div className="w-12 h-1 bg-accent mx-auto"></div>

        <h2 className="text-4xl md:text-6xl font-bold tracking-tight uppercase leading-none max-w-3xl mx-auto">
          {heading}
        </h2>
        
        <p className="text-gray-400 text-lg md:text-xl max-w-xl mx-auto font-light leading-relaxed">
          {subheading}
        </p>

        <div className="pt-4">
          <Link
            href="/contact"
            onClick={() => trackEvent("cta_button_click", { label: heading })}
            className="inline-flex items-center space-x-3 px-8 py-4 bg-accent text-white font-semibold hover:bg-accent-hover transition-colors duration-300 group"
          >
            <span>{buttonText}</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
