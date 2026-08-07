interface TestimonialProps {
  quote: string;
  author: string;
  role: string;
  company: string;
  industry: string;
}

export default function Testimonial({
  quote,
  author,
  role,
  company,
  industry
}: TestimonialProps) {
  return (
    <div className="bg-cardbg border border-gray-100 p-8 flex flex-col justify-between space-y-8 hover:border-accent/20 transition-premium">
      <div className="space-y-4">
        {/* Editorial quotation mark */}
        <span className="font-display text-6xl text-accent/20 leading-none select-none block -mb-4">
          “
        </span>
        <blockquote className="text-lg md:text-xl text-primary font-medium tracking-tight leading-relaxed italic">
          {quote}
        </blockquote>
      </div>

      <div className="pt-6 border-t border-gray-50 flex items-center justify-between">
        <div className="space-y-0.5">
          <p className="text-sm font-bold uppercase tracking-tight text-primary">{author}</p>
          <p className="text-xs text-muted">
            {role}, <span className="font-semibold text-gray-500">{company}</span>
          </p>
        </div>
        <span className="text-[10px] uppercase font-mono tracking-widest text-gray-400 bg-gray-50 py-1 px-2.5">
          {industry}
        </span>
      </div>
    </div>
  );
}
