export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
  industry: string;
}

export const testimonials: Testimonial[] = [
  {
    quote: "UDAYA helped us turn our marketing into a predictable growth channel. Their structured approach to creative testing and attribution gave us the clarity we needed to scale.",
    author: "Elena Rostova",
    role: "VP of Growth",
    company: "Lumina Retail",
    industry: "E-commerce"
  },
  {
    quote: "Unlike agencies that just send monthly spreadsheets of impressions, UDAYA aligns their campaigns directly with our clinic capacity. They are a true partner in patient acquisition.",
    author: "Dr. Marcus Vance",
    role: "Chief Marketing Officer",
    company: "Nexus Health Group",
    industry: "Healthcare"
  },
  {
    quote: "Their rebranding work did more than change our logo—it repositioned our luxury tower in the minds of affluent buyers. The entire development sold out months ahead of schedule.",
    author: "Rajesh K. Pillai",
    role: "Managing Director",
    company: "Apex Luxury Homes",
    industry: "Real Estate"
  },
  {
    quote: "UDAYA's content strategy and SEO audit helped us reduce our reliance on paid search by 40% while organic inquiries hit all-time highs. Highly recommended.",
    author: "Sarah Jenkins",
    role: "Head of Marketing",
    company: "Vanguard Learning Systems",
    industry: "Education"
  }
];
