import Link from "next/link";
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

interface LogoStyle {
  bg: string;
  letters: string;
  subtext?: string;
  glowColor?: string;
  borderColor?: string;
}

function getLogoStyle(slug: string, name: string): LogoStyle {
  switch (slug) {
    case "omsritara":
      return {
        bg: "linear-gradient(135deg, #3b0764 0%, #6d28d9 60%, #db2777 100%)",
        letters: "OS",
        subtext: "OM SRITARA",
        glowColor: "rgba(219, 39, 119, 0.35)"
      };
    case "brilliantmemorycomputers":
      return {
        bg: "linear-gradient(135deg, #090d16 0%, #111827 100%)",
        letters: "BMC",
        subtext: "BRILLIANT MEMORY",
        glowColor: "rgba(6, 182, 212, 0.25)",
        borderColor: "border-cyan-500/20"
      };
    case "ftdshardware":
      return {
        bg: "linear-gradient(135deg, #172554 0%, #1d4ed8 100%)",
        letters: "FTDS",
        subtext: "HARDWARE",
        glowColor: "rgba(37, 99, 235, 0.3)"
      };
    case "ftdigitalcomputer":
      return {
        bg: "linear-gradient(135deg, #030712 0%, #1f2937 100%)",
        letters: "FTD",
        subtext: "DIGITAL COMPUTER",
        glowColor: "rgba(107, 114, 128, 0.25)"
      };
    case "tncomputers":
      return {
        bg: "linear-gradient(135deg, #022c22 0%, #047857 100%)",
        letters: "TNC",
        subtext: "TN COMPUTERS",
        glowColor: "rgba(5, 150, 105, 0.3)"
      };
    case "itfixer":
      return {
        bg: "linear-gradient(135deg, #431407 0%, #c2410c 100%)",
        letters: "ITF",
        subtext: "IT FIXER",
        glowColor: "rgba(234, 88, 12, 0.3)"
      };
    case "itfixer199":
      return {
        bg: "linear-gradient(135deg, #170020 0%, #311042 50%, #581c87 100%)",
        letters: "ITF @199",
        subtext: "LAPTOP SERVICES",
        glowColor: "rgba(168, 85, 247, 0.3)"
      };
    case "ftdigitalsolutions":
      return {
        bg: "linear-gradient(135deg, #1e1b4b 0%, #3730a3 100%)",
        letters: "FTDS",
        subtext: "DIGITAL SOLUTIONS",
        glowColor: "rgba(79, 70, 229, 0.3)"
      };
    case "sport-ims":
      return {
        bg: "linear-gradient(135deg, #450a0a 0%, #991b1b 100%)",
        letters: "S-IMS",
        subtext: "SPORTS EVENT SAAS",
        glowColor: "rgba(220, 38, 38, 0.3)"
      };
    case "tnssca":
      return {
        bg: "linear-gradient(135deg, #042f2e 0%, #0f766e 100%)",
        letters: "TNSSCA",
        subtext: "SKATERS ASSOCIATION",
        glowColor: "rgba(13, 148, 136, 0.3)"
      };
    case "justvy-global":
      return {
        bg: "linear-gradient(135deg, #18181b 0%, #27272a 100%)",
        letters: "JVY",
        subtext: "JUSTVY GLOBAL",
        glowColor: "rgba(255, 255, 255, 0.12)"
      };
    case "skorpion-india":
      return {
        bg: "linear-gradient(135deg, #09090b 0%, #1e1b4b 100%)",
        letters: "SKP",
        subtext: "SKORPION ACTIVE",
        glowColor: "rgba(249, 115, 22, 0.15)"
      };
    case "wencuts":
      return {
        bg: "linear-gradient(135deg, #2d1a03 0%, #090500 100%)",
        letters: "W/C",
        subtext: "WENCUTS ACADEMY",
        glowColor: "rgba(245, 158, 11, 0.25)"
      };
    default:
      return {
        bg: "linear-gradient(135deg, #1c1c1c 0%, #27272a 100%)",
        letters: name.substring(0, 3).toUpperCase(),
        subtext: name.toUpperCase()
      };
  }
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
  const logoStyle = getLogoStyle(slug, clientName);
  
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
      {/* Dynamic CSS Brand Logo Card */}
      <div 
        className="relative aspect-video w-full overflow-hidden border-b border-gray-100/40 flex flex-col items-center justify-center p-8 transition-transform duration-700 ease-out group-hover:scale-[1.01]"
        style={{ 
          background: logoStyle.bg,
          boxShadow: logoStyle.glowColor ? `inset 0 0 50px ${logoStyle.glowColor}` : "none"
        }}
      >
        <div className="text-center space-y-2">
          {/* Logo Mark */}
          <div 
            className="text-4xl md:text-5xl font-black tracking-tight text-white font-display drop-shadow-[0_4px_15px_rgba(0,0,0,0.4)] select-none uppercase"
          >
            {logoStyle.letters}
          </div>
          {/* Logo Subtext */}
          {logoStyle.subtext && (
            <div className="text-[8px] font-mono tracking-[0.3em] text-white/60 font-semibold uppercase">
              {logoStyle.subtext}
            </div>
          )}
        </div>

        {/* Short result overlay pill */}
        <div className="absolute top-4 right-4 bg-primary text-white text-[10px] font-mono py-1 px-2.5 uppercase tracking-wider font-semibold">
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
