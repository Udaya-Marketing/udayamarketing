interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  light?: boolean;
}

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  light = false
}: SectionHeadingProps) {
  return (
    <div className="space-y-4 mb-16 max-w-3xl">
      {eyebrow && (
        <span className={`text-xs uppercase tracking-widest font-bold ${
          light ? "text-white/60" : "text-accent"
        }`}>
          {eyebrow}
        </span>
      )}
      <h2 className={`text-3xl md:text-5xl font-bold uppercase tracking-tight leading-none ${
        light ? "text-white" : "text-primary"
      }`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`text-lg leading-relaxed ${
          light ? "text-gray-400" : "text-muted"
        }`}>
          {subtitle}
        </p>
      )}
      {/* Thin line */}
      <div className={`w-full h-[1px] ${
        light ? "bg-white/10" : "bg-gray-200"
      }`}></div>
    </div>
  );
}
