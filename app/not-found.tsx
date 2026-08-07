import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-6 py-20 relative overflow-hidden bg-offwhite">
      {/* Decorative blurred background shapes */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-accent/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="relative z-10 space-y-6 max-w-md mx-auto">
        <h1 className="text-8xl md:text-9xl font-extrabold tracking-tight text-accent font-display leading-none">
          404
        </h1>
        
        <div className="space-y-2">
          <h2 className="text-xl md:text-2xl font-bold uppercase tracking-tight text-primary">
            CAMPAIGN REDIRECT
          </h2>
          <p className="text-muted text-sm md:text-base leading-relaxed font-light">
            Looks like this page went off the campaign.
          </p>
        </div>

        <div className="pt-6">
          <Link
            href="/"
            className="inline-flex items-center space-x-2 px-6 py-3.5 bg-primary text-white text-xs font-semibold uppercase tracking-wider hover:bg-accent transition-colors duration-300 group"
          >
            <span>Back Home</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </div>
  );
}
