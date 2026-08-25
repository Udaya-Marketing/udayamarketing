export interface Project {
  slug: string;
  clientName: string;
  industry: string;
  category: string; // Used for filtering (Branding, Social Media, Performance, SEO, Websites, Content)
  title: string;
  services: string[];
  shortResult: string;
  description: string;
  imageUrl: string;
}

export const projects: Project[] = [
  {
    slug: "crucian-infotech",
    clientName: "Crucian Infotech",
    industry: "Healthcare Tech",
    category: "Performance",
    title: "Scaling patient management adoption with intent-based B2B marketing.",
    services: ["Performance Marketing", "Lead Generation", "Search Engine Optimization"],
    shortResult: "+180% Registrations",
    description: "Crucian Infotech needed to scale adoption of their custom healthcare management solutions across clinics. We designed a multi-channel paid search strategy and landing page experiences that turned high-intent queries into software sign-ups.",
    imageUrl: "/images/work-healthcare.jpg"
  },
  {
    slug: "pk-homes-constructions",
    clientName: "PK Home's and Constructions",
    industry: "Real Estate & Construction",
    category: "Branding",
    title: "Rebranding local luxury plots to command premium market pricing.",
    services: ["Branding", "Creative Design", "Website Development"],
    shortResult: "100% Units Sold in 3 Months",
    description: "PK Home's and Constructions was launching a new modern residential layout. We crafted a premium visual identity system, custom website, and physical marketing collateral that captured their high-end architectural vision.",
    imageUrl: "/images/work-realestate.jpg"
  },
  {
    slug: "tamilnadu-shop",
    clientName: "Tamilnadu.shop",
    industry: "E-commerce",
    category: "Performance",
    title: "Scaling a regional direct-to-consumer e-commerce portal past 8-figures.",
    services: ["Performance Marketing", "E-commerce Development", "E-commerce Marketing"],
    shortResult: "3.2X Average ROAS",
    description: "Tamilnadu.shop experienced slow catalog conversion rates. We restructured their Meta Ads targeting setups, refined creative testing, and built custom analytics tracking for multi-touch attribution.",
    imageUrl: "/images/work-ecommerce.jpg"
  },
  {
    slug: "ftds-academy",
    clientName: "FTDS Academy",
    industry: "Education & Academy",
    category: "SEO",
    title: "Increasing organic student course admissions via long-form local SEO clusters.",
    services: ["SEO", "Content Marketing", "Digital Marketing Strategy"],
    shortResult: "+210% Search Traffic",
    description: "FTDS Academy wanted to rely less on expensive print advertising. We implemented a complete content strategy targeting parent-led search queries, optimizing their website speed, and building page domain authority.",
    imageUrl: "/images/work-education.jpg"
  },
  {
    slug: "justvy-global-innovations",
    clientName: "Justvy Global Innovations LLP",
    industry: "Cloud & Tech",
    category: "Websites",
    title: "A sleek, conversion-focused web identity refresh for a cloud scaleup.",
    services: ["Website Development", "Branding", "Google Ads"],
    shortResult: "+75% Sign-up Rate",
    description: "Justvy Global Innovations LLP needed a website that explained their complex machine learning and cloud algorithms simply. We built an interactive, minimal digital experience that visually engaged prospects and reduced bounce rates by 40%.",
    imageUrl: "/images/work-tech.jpg"
  },
  {
    slug: "santhiya-vaathu-kadai",
    clientName: "Santhiya Vaathu Kadai",
    industry: "Restaurant & Hospitality",
    category: "Social Media",
    title: "Driving footfall and booking increases for a specialty local restaurant.",
    services: ["Social Media Marketing", "Creative Design", "Local SEO"],
    shortResult: "+140% Weekly Diners",
    description: "Santhiya Vaathu Kadai wanted to highlight their specialty specialty recipes and drive local dine-in guests. We created an aesthetic-focused Instagram and TikTok campaign with travel food creators, increasing online reservations.",
    imageUrl: "/images/work-hospitality.jpg"
  },
  {
    slug: "rr-it-stores",
    clientName: "RR IT Stores",
    industry: "IT Hardware Retail",
    category: "Social Media",
    title: "Boosting physical store footfall and local B2B hardware leads.",
    services: ["Social Media Marketing", "Performance Marketing", "Branding"],
    shortResult: "+115% Store Traffic",
    description: "RR IT Stores wanted to boost walk-ins and local bulk IT purchases. We designed high-converting geo-targeted maps ads and localized search campaigns.",
    imageUrl: "/images/work-tech.jpg"
  },
  {
    slug: "cinigama-studio",
    clientName: "Cinigama Studio",
    industry: "Creative Media & Photography",
    category: "Branding",
    title: "Establishing a premium visual brand identity and local search rankings for a creative media studio.",
    services: ["Branding", "Local SEO", "Social Media Marketing"],
    shortResult: "3.5X Booking Inquiries",
    description: "Cinigama Studio wanted to establish a premium brand presence in the highly competitive wedding and event media space. We re-engineered their visual brand identity system, optimized local Google search coordinates, and launched highly engaging editorial grids.",
    imageUrl: "/images/cinigama.png"
  }
];
