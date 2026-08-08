"use client";

import { useState } from "react";
import { projects } from "@/data/projects";
import ProjectCard from "@/components/ProjectCard";
import CTA from "@/components/CTA";

export default function WorkPage() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filters = [
    { name: "All Work", value: "All" },
    { name: "Digital Marketing", value: "Digital Marketing" },
    { name: "Software & Platforms", value: "Software" }
  ];

  const filteredProjects = activeFilter === "All"
    ? projects
    : activeFilter === "Digital Marketing"
      ? projects.filter((p) => p.instagram !== undefined)
      : projects.filter((p) => p.websiteUrl !== undefined);

  return (
    <div className="space-y-24 md:space-y-32 pb-0">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 pt-12 md:pt-20">
        <div className="space-y-8 max-w-4xl">
          <span className="text-xs uppercase tracking-widest font-extrabold text-accent bg-accent/5 px-3 py-1.5 rounded-none inline-block">
            OUR PORTFOLIO
          </span>
          <h1 className="text-4xl md:text-7xl font-bold uppercase tracking-tight leading-[0.95] text-primary">
            WORK THAT MOVES <br />
            BUSINESS <span className="text-accent">FORWARD.</span>
          </h1>
          <p className="text-muted text-lg md:text-xl font-light leading-relaxed max-w-2xl pt-2">
            Explore our selected case studies demonstrating how Udaya Marketing combines analytical strategy and creative storytelling to generate measurable growth.
          </p>
        </div>
      </section>

      {/* Filterable Grid */}
      <section className="max-w-7xl mx-auto px-6 space-y-12">
        {/* Filters Panel */}
        <div className="flex flex-wrap items-center gap-2 border-b border-gray-200 pb-6">
          {filters.map((flt) => (
            <button
              key={flt.value}
              onClick={() => setActiveFilter(flt.value)}
              className={`px-4 py-2 text-xs uppercase font-mono font-semibold tracking-wider transition-all duration-200 ${
                activeFilter === flt.value
                  ? "bg-primary text-white"
                  : "bg-transparent text-gray-500 hover:text-primary hover:bg-gray-100"
              }`}
            >
              {flt.name}
            </button>
          ))}
        </div>

        {/* Project Cards Grid */}
        {filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.slug}
                slug={project.slug}
                clientName={project.clientName}
                industry={project.industry}
                title={project.title}
                services={project.services}
                shortResult={project.shortResult}
                imageUrl={project.imageUrl}
                instagram={project.instagram}
                followers={project.followers}
                websiteUrl={project.websiteUrl}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white border border-gray-100">
            <p className="text-muted text-sm font-light">No projects found in this category yet. Check back soon.</p>
          </div>
        )}
      </section>

      {/* CTA */}
      <CTA />
    </div>
  );
}
