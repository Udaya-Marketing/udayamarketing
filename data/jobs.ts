export interface Job {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string; // Full-time, Part-time, Contract
  experience: string;
  description: string;
  responsibilities: string[];
}

export const jobs: Job[] = [
  {
    id: "digital-marketing-exec",
    title: "Digital Marketing Executive",
    department: "Marketing Strategy",
    location: "Namakkal, Tamil Nadu (On-site)",
    type: "Full-time",
    experience: "1-3 years",
    description: "We are looking for a detailed Digital Marketing Executive to coordinate and execute multi-channel campaigns for client brands. You will oversee daily campaign performance and align with designers and writers.",
    responsibilities: [
      "Set up and monitor search, display, and social marketing campaigns.",
      "Work alongside creative teams to produce high-impact ad copy and graphics.",
      "Track and report daily performance metrics using Google Analytics.",
      "Conduct keyword and competitive research to support strategic planning."
    ]
  },
  {
    id: "performance-marketing-spec",
    title: "Performance Marketing Specialist",
    department: "Paid Media",
    location: "Hybrid (Namakkal/Remote)",
    type: "Full-time",
    experience: "3-5 years",
    description: "Manage and scale high-budget paid media campaigns across Meta, Google, LinkedIn, and programmatic channels. This role focuses on maximizing acquisition efficiency and ROAS.",
    responsibilities: [
      "Formulate, execute, and optimize paid media funnels for e-commerce and lead-gen clients.",
      "Design structured creative testing frameworks (Creative Sandbox) to identify winners.",
      "Collaborate on server-side tracking, custom event setup, and attribution models.",
      "Audit existing ad accounts and identify immediate optimization opportunities."
    ]
  },
  {
    id: "social-media-manager",
    title: "Social Media Manager",
    department: "Creative & Content",
    location: "Namakkal, Tamil Nadu (On-site)",
    type: "Full-time",
    experience: "2-4 years",
    description: "Grow visual presence and brand engagement for our clients on Instagram, TikTok, LinkedIn, and YouTube. You will own the content creation calendar from ideation to community response.",
    responsibilities: [
      "Develop monthly social media content strategies and grid designs.",
      "Produce engaging copy, video briefs, and work with designers on graphics.",
      "Engage with followers and build interactive communities for diverse client pages.",
      "Leverage creator and influencer partnerships to expand brand reach."
    ]
  },
  {
    id: "graphic-designer",
    title: "Graphic Designer",
    department: "Creative & Content",
    location: "Namakkal, Tamil Nadu (On-site)",
    type: "Full-time",
    experience: "2-5 years",
    description: "Design premium digital visual systems, advertising creative, branding guidelines, and custom presentation collateral that match Udaya's high-aesthetic editorial style.",
    responsibilities: [
      "Design static and motion graphics for social ads and display campaigns.",
      "Develop cohesive brand identities, typography systems, and color palettes.",
      "Collaborate with developers to deliver website layouts and wireframes.",
      "Maintain strict visual guidelines and premium design quality across clients."
    ]
  },
  {
    id: "seo-specialist",
    title: "SEO Specialist",
    department: "Organic Growth",
    location: "Remote (India)",
    type: "Full-time",
    experience: "2-4 years",
    description: "Conduct technical SEO audits, implement on-page optimizations, design semantic search strategies, and run high-authority link-building campaigns to improve client rankings.",
    responsibilities: [
      "Perform technical SEO audits, site architecture tuning, and core web vital checks.",
      "Research high-intent search terms and map keywords to content hubs.",
      "Optimize page components (tags, schema markups, alt texts, heading tags).",
      "Monitor indexing and rankings using Google Search Console and Semrush."
    ]
  }
];
