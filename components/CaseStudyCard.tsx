"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { trackEvent } from "@/utils/analytics";

interface CaseStudyCardProps {
  slug: string;
  clientName: string;
  industry: string;
  title: string;
  challenge: string;
  results: { value: string; label: string }[];
  imageUrl: string;
}

export default function CaseStudyCard({
  slug,
  clientName,
  industry,
  title,
  challenge,
  results,
  imageUrl
}: CaseStudyCardProps) {
  return (
    <div className="bg-cardbg border border-gray-100 p-6 md:p-8 flex flex-col md:flex-row gap-8 items-stretch group hover:border-accent/30 transition-premium">
      {/* Visual left/top block */}
      <div className="relative md:w-1/3 aspect-video md:aspect-auto min-h-[220px] overflow-hidden bg-gray-50">
        <Image
          src={imageUrl}
          alt={`${clientName} Case Study image`}
          fill
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-102"
          sizes="(max-width: 768px) 100vw, 30vw"
        />
      </div>

      {/* Info right/bottom block */}
      <div className="flex-1 flex flex-col justify-between space-y-6">
        <div className="space-y-4">
          <div className="flex items-center space-x-2 text-xs uppercase tracking-widest font-bold text-accent">
            <span>{clientName}</span>
            <span className="text-gray-300">•</span>
            <span className="text-gray-400 font-medium">{industry}</span>
          </div>

          <h3 className="text-2xl font-bold uppercase tracking-tight text-primary leading-tight">
            {title}
          </h3>

          <p className="text-muted text-sm leading-relaxed max-w-2xl line-clamp-3">
            <strong className="text-primary font-semibold">Challenge: </strong>
            {challenge}
          </p>
        </div>

        {/* Results grid + CTA */}
        <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-center justify-between pt-6 border-t border-gray-100">
          <div className="flex gap-8">
            {results.slice(0, 3).map((res) => (
              <div key={res.label} className="space-y-1">
                <p className="text-2xl md:text-3xl font-extrabold text-primary tracking-tight font-display">
                  {res.value}
                </p>
                <p className="text-[10px] uppercase font-mono tracking-widest text-gray-400 font-medium">
                  {res.label}
                </p>
              </div>
            ))}
          </div>

          <Link
            href={`/case-studies/${slug}`}
            onClick={() => trackEvent("view_case_study", { client: clientName })}
            className="inline-flex items-center space-x-2 text-xs font-semibold uppercase tracking-wider text-primary group-hover:text-accent transition-colors shrink-0"
          >
            <span>View Full Details</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
