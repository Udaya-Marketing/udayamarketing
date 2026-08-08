import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Globe } from "lucide-react";
import { caseStudies } from "@/data/caseStudies";

const InstagramIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

interface ProjectCardProps {
  slug: string;
  clientName: string;
  industry: string;
  title: string;
  services: string[];
  shortResult: string;
  imageUrl: string;
  instagram?: string;
  followers?: string;
  websiteUrl?: string;
}

export default function ProjectCard({
  slug,
  clientName,
  industry,
  title,
  services,
  shortResult,
  imageUrl,
  instagram,
  followers,
  websiteUrl
}: ProjectCardProps) {
  const hasCaseStudy = caseStudies.some((cs) => cs.slug === slug);
  
  // Decide destination link
  let href = `/work/${slug}`;
  let external = false;
  
  if (!hasCaseStudy) {
    if (websiteUrl) {
      href = websiteUrl;
      external = true;
    } else if (instagram) {
      const handle = instagram.replace("@", "");
      href = `https://instagram.com/${handle}`;
      external = true;
    } else {
      href = "#";
    }
  }

  const cardContent = (
    <div className="group block bg-cardbg border border-gray-100/60 overflow-hidden transition-premium hover:border-accent/30 flex flex-col h-full">
      {/* Zoom-on-hover Image container */}
      <div className="relative aspect-video w-full overflow-hidden bg-gray-50 border-b border-gray-100/40">
        <Image
          src={imageUrl}
          alt={`${clientName} Project Case Study`}
          fill
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        {/* Short result overlay pill */}
        <div className="absolute top-4 right-4 bg-primary text-white text-xs font-mono py-1.5 px-3 uppercase tracking-wider font-semibold">
          {shortResult}
        </div>
      </div>

      {/* Info container */}
      <div className="p-6 flex-1 flex flex-col justify-between space-y-6">
        <div className="space-y-3">
          <div className="flex items-center space-x-2 text-xs uppercase tracking-widest font-semibold text-accent">
            <span>{clientName}</span>
            <span className="text-gray-300">•</span>
            <span className="text-gray-400 font-medium">{industry}</span>
          </div>
          <h3 className="text-xl font-bold uppercase tracking-tight text-primary leading-tight group-hover:text-accent transition-colors duration-300">
            {title}
          </h3>
        </div>

        <div className="flex flex-col space-y-4">
          {/* Social / Web Handles badge */}
          {(instagram || websiteUrl) && (
            <div className="flex items-center space-x-2 text-xs font-mono text-gray-500 py-1.5 px-3 bg-gray-50/80 border border-gray-150 w-fit">
              {instagram ? (
                <>
                  <InstagramIcon className="w-3.5 h-3.5 text-accent shrink-0" />
                  <span>
                    Instagram: <span className="font-semibold text-primary">{instagram}</span>
                    {followers && <span className="text-gray-400 font-normal"> ({followers})</span>}
                  </span>
                </>
              ) : (
                <>
                  <Globe className="w-3.5 h-3.5 text-accent shrink-0" />
                  <span>
                    Website: <span className="font-semibold text-primary">{websiteUrl ? websiteUrl.replace("https://", "").replace("www.", "") : ""}</span>
                  </span>
                </>
              )}
            </div>
          )}

          {/* List of services */}
          <div className="flex flex-wrap gap-1.5">
            {services.slice(0, 2).map((srv) => (
              <span
                key={srv}
                className="text-[10px] uppercase font-mono tracking-wider font-medium text-gray-500 bg-gray-50 py-1 px-2.5"
              >
                {srv}
              </span>
            ))}
          </div>

          <div className="flex items-center space-x-2 text-xs font-semibold uppercase tracking-wider text-primary group-hover:text-accent transition-colors pt-2 border-t border-gray-50">
            <span>
              {hasCaseStudy 
                ? "View Case Study" 
                : external && instagram 
                  ? "Visit Instagram Page" 
                  : "Visit Platform Website"
              }
            </span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>
        </div>
      </div>
    </div>
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className="block h-full">
        {cardContent}
      </a>
    );
  }

  return (
    <Link href={href} className="block h-full">
      {cardContent}
    </Link>
  );
}
