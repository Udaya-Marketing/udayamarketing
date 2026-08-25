export interface CaseStudy {
  slug: string;
  clientName: string;
  industry: string;
  title: string;
  services: string[];
  challenge: string;
  objective: string;
  strategy: string;
  execution: string;
  creativeApproach: string;
  results: { value: string; label: string }[];
  keyLearnings: string[];
  imageUrl: string;
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "crucian-infotech",
    clientName: "Crucian Infotech",
    industry: "Healthcare Tech",
    title: "Scaling patient management adoption with intent-based B2B marketing.",
    services: ["Performance Marketing", "Lead Generation", "Search Engine Optimization"],
    challenge: "Crucian Infotech was struggling to scale registrations for their patient management software among regional healthcare clinics. Their sales cycles were long, and traditional sales reps were hitting blockades because local clinics relied on paper and local spreadsheets.",
    objective: "To increase monthly SaaS registrations by 100% and reduce customer acquisition costs (CAC) by 30% within a six-month period.",
    strategy: "Instead of generic display ads, we built an intent-based search campaign centered around specific software features, security compliance (HIPAA), and localized landing pages showing active case studies. We aligned technical SEO with search keywords to capture organic users.",
    execution: "We rebuilt the campaign structures, implemented Google search call actions, and set up dynamic software demo booking forms on optimized landing pages. Continuous A/B testing of ad copies and landing page CTA layouts helped maximize the signup rate.",
    creativeApproach: "We kept the interface professional, secure, and user-friendly. CTA copy was adjusted from generic 'Submit' to action-oriented 'Book a Free Software Demo' with real-time slot scheduling.",
    results: [
      { value: "+180%", label: "SaaS Registrations" },
      { value: "-35%", label: "Reduction in CPA" },
      { value: "+210%", label: "Demo Sign-up Rate" }
    ],
    keyLearnings: [
      "Offering instant interactive software tours directly on the landing page doubles demo sign-up rates.",
      "Targeting regional clinic managers instead of doctors yields higher response rates for B2B tech.",
      "Clear, upfront data security and HIPAA symbols significantly lower form abandonment rates."
    ],
    imageUrl: "/images/work-healthcare.jpg"
  },
  {
    slug: "pk-homes-constructions",
    clientName: "PK Home's and Constructions",
    industry: "Real Estate & Construction",
    title: "Rebranding local luxury plots to command premium market pricing.",
    services: ["Branding", "Creative Design", "Website Development"],
    challenge: "PK Home's and Constructions was introducing a premium residential tower and gated community layout. However, their existing brand identity felt dated and matched middle-market properties, preventing them from attracting high-net-worth buyers willing to pay premium square-foot pricing.",
    objective: "Create a visual and narrative identity that positions the project as an exclusive luxury community, driving high-quality inbound requests and resulting in full unit sales.",
    strategy: "We repositioned PK Home's and Constructions around 'Modernist Sanctuary'—a narrative that highlights architectural structural integrity, premium materials, and privacy. We launched a high-end visual identity, typography system, premium brochures, and a clean website.",
    execution: "Our design team built a minimalist design system using large typography, thin geometric layout structures, and high-fidelity 3D rendering showcases. The website was optimized for smooth scrolling and screen transitions, feeling like a premium digital gallery.",
    creativeApproach: "A palette of muted charcoal, warm stone, and gold accents. Clean serif headers mixed with sleek geometric sans-serif subtexts to establish a high-fashion, high-architecture look.",
    results: [
      { value: "100%", label: "Units Sold in 3 Months" },
      { value: "3.5X", label: "Average ROAS" },
      { value: "+120%", label: "Lead Quality Index" }
    ],
    keyLearnings: [
      "Luxury buyers value negative space and slow, elegant digital experiences over flashy animations.",
      "Restricting layout specifications to 'request pricing brochure' increases lead intent and qualification.",
      "Consistent typography across physical site showrooms and digital screens creates a seamless buyer journey."
    ],
    imageUrl: "/images/work-realestate.jpg"
  },
  {
    slug: "tamilnadu-shop",
    clientName: "Tamilnadu.shop",
    industry: "E-commerce",
    title: "Scaling a regional direct-to-consumer e-commerce portal past 8-figures.",
    services: ["Performance Marketing", "E-commerce Development", "E-commerce Marketing"],
    challenge: "Tamilnadu.shop saw customer acquisition costs rise on Meta Ads, causing their ROAS to slip to 1.5x. Their catalog mapping was flawed, making it difficult to understand which creatives and regional product items were actually driving sales.",
    objective: "Scale ad spend by 2x while maintaining a minimum ROAS of 3.0x, and implement accurate attribution modeling to track customer journeys.",
    strategy: "We transitioned Tamilnadu.shop from single-ad campaigns to an automated broad-targeting account structure, focusing our efforts on rapid creative testing (Creative Sandbox) to discover winning hooks. We integrated server-side conversion tracking.",
    execution: "We designed over 100 variations of social videos, focusing on customer pain points, regional styling, and unboxing reviews. We set up Server-Side API tracking to resolve attribution gaps caused by browser updates.",
    creativeApproach: "High-contrast, fast-paced, native-style social videos that look user-generated but maintain clean typography and a premium aesthetic.",
    results: [
      { value: "3.2X", label: "Average ROAS" },
      { value: "+145%", label: "Online Sales Volume" },
      { value: "-40%", label: "Cost Per Acquisition" }
    ],
    keyLearnings: [
      "Broad targeting combined with strong regional creative hooks outperforms narrow demographic targeting.",
      "Server-side tracking reveals up to 30% more accurate purchase data that browser pixels miss.",
      "The first 3 seconds of a product video represent 80% of its performance contribution."
    ],
    imageUrl: "/images/work-ecommerce.jpg"
  },
  {
    slug: "cinigama-studio",
    clientName: "Cinigama Studio",
    industry: "Creative Media & Photography",
    title: "Establishing a premium visual brand identity and local search rankings for a creative media studio.",
    services: ["Branding", "Local SEO", "Social Media Marketing"],
    challenge: "Cinigama Studio was producing high-quality videography and photography, but their brand presentation did not reflect their level of artistry. They were competing on price with low-end videographers and struggled to attract premium wedding and corporate event bookings in Namakkal and Karur districts.",
    objective: "Reposition the studio as a premium media brand, secure top 3 local map search positions, and drive high-value wedding and event booking inquiries within four months.",
    strategy: "We redesigned their visual brand guidelines—introducing a dark cinematic color palette, high-contrast serif typography, and curated storytelling layout blocks. In parallel, we built a comprehensive local SEO structure targeting regional locations (wedding photography in Namakkal, Tiruchengode, etc.) and optimized their social media grids with high-impact reels.",
    execution: "We rebuilt their logo and color guidelines, optimized their Google Business Profile with client case studies, structured local citation links, and launched vertical video teasers showcasing behind-the-scenes editing workflows.",
    creativeApproach: "A palette of rich obsidian black, cream white, and gold accents. Large cinematic imagery, layout blocks emphasizing negative space, and premium serif typography to establish an editorial feel.",
    results: [
      { value: "3.5X", label: "Booking Inquiries" },
      { value: "Top 3", label: "Local Map Rankings" },
      { value: "+180%", label: "Social Profile Reach" }
    ],
    keyLearnings: [
      "Editorial photography brands convert best when they display single, high-impact hero shots rather than cluttered gallery grids.",
      "Integrating local geo-tags on social media reels significantly increases regional inquiry conversion.",
      "Offering upfront transparent pricing tiers for premium packages improves client qualification and saves sales follow-up times."
    ],
    imageUrl: "/images/cinigama.png"
  }
];
