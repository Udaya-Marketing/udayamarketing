export interface Project {
  slug: string;
  clientName: string;
  industry: string;
  category: string; // Used for filtering (Social Media, Performance, SEO, Websites, Branding, Software)
  title: string;
  services: string[];
  shortResult: string;
  description: string;
  imageUrl: string;
  instagram?: string;
  followers?: string;
  postsCount?: string;
  websiteUrl?: string;
}

export const projects: Project[] = [
  // --- DIGITAL MARKETING / INSTAGRAM portfolio ---
  {
    slug: "omsritara",
    clientName: "Om Sritara",
    industry: "Spiritual Healing & Reiki",
    category: "Social Media",
    title: "Organic growth and design strategy for Reiki & crystal healing hub.",
    services: ["Social Media Marketing", "Creative Design", "Branding"],
    shortResult: "12.4K+ Followers",
    instagram: "@omsritara",
    followers: "12.4K",
    postsCount: "340+",
    description: "Om Sritara is a prominent spiritual healing center in Chennai. We designed their corporate visual identity, created aesthetic social grids for crystals, and scaled organic Instagram engagement by 85%.",
    imageUrl: "/images/work-hospitality.jpg"
  },
  {
    slug: "brilliantmemorycomputers",
    clientName: "Brilliant Memory Computers (BMC)",
    industry: "High-Performance IT Store",
    category: "Social Media",
    title: "Viral gaming PC assembly video production and visual grid management.",
    services: ["Social Media Marketing", "Video Production", "Branding"],
    shortResult: "85K+ Followers",
    instagram: "@brilliant_memory_computers",
    followers: "85.2K",
    postsCount: "520+",
    description: "Brilliant Memory Computers (BMC) is a premier custom gaming hardware shop in Anna Salai, Chennai. We created viral assembly reels and optimized their catalog layout, driving over 5M+ views.",
    imageUrl: "/images/work-tech.jpg"
  },
  {
    slug: "ftdshardware",
    clientName: "FTDS Hardware",
    industry: "Refurbished Enterprise Systems",
    category: "Performance",
    title: "High-ROI lead generation ads for certified pre-owned enterprise laptops.",
    services: ["Performance Marketing", "Lead Generation", "Local SEO"],
    shortResult: "42.1K+ Followers",
    instagram: "@ftds_hardware",
    followers: "42.1K",
    postsCount: "290+",
    description: "FTDS Hardware specializes in refurbished business-class laptops in Chennai. We ran geo-targeted Instagram and Google search campaigns that captured wholesale B2B and student volume buyer queries.",
    imageUrl: "/images/work-tech.jpg"
  },
  {
    slug: "ftdigitalcomputer",
    clientName: "FT Digital Computer",
    industry: "Computer & Laptops Retail",
    category: "Social Media",
    title: "Aesthetic product photography and promotional social templates.",
    services: ["Social Media Marketing", "Branding", "Local SEO"],
    shortResult: "18.5K+ Followers",
    instagram: "@ft_digital_computer",
    followers: "18.5K",
    postsCount: "180+",
    description: "FT Digital Computer is a regional retailer of computer peripherals and hardware systems. We structured their promotional grids, lowering client acquisition costs via local social map ads.",
    imageUrl: "/images/work-tech.jpg"
  },
  {
    slug: "tncomputers",
    clientName: "TN Computers",
    industry: "Hardware Sales & Repairs",
    category: "Social Media",
    title: "Local maps indexing and repair service visual highlights.",
    services: ["Social Media Marketing", "Local SEO", "Creative Design"],
    shortResult: "9.8K+ Followers",
    instagram: "@tn_computers",
    followers: "9.8K",
    postsCount: "110+",
    description: "TN Computers in KK Nagar provides expert computer repair services. We optimized their local map search presence and published structured visual service templates on Instagram.",
    imageUrl: "/images/work-tech.jpg"
  },
  {
    slug: "itfixer",
    clientName: "IT Fixer",
    industry: "Laptop Repair Experts",
    category: "Performance",
    title: "Strategic maps ads driving instant customer calls and diagnostics.",
    services: ["Performance Marketing", "Google Ads", "Local SEO"],
    shortResult: "15.6K+ Followers",
    instagram: "@it_fixer",
    followers: "15.6K",
    postsCount: "95+",
    description: "IT Fixer is a dedicated computer repair service network in Chennai. We deployed target search call extension ads and optimized their local search profile cards.",
    imageUrl: "/images/work-tech.jpg"
  },
  {
    slug: "itfixer199",
    clientName: "IT Fixer @ 199",
    industry: "Affordable Tech Diagnostics",
    category: "Performance",
    title: "Mobile app download campaigns and high-volume local customer lead ads.",
    services: ["Performance Marketing", "Social Media Marketing", "Lead Generation"],
    shortResult: "28K+ Followers",
    instagram: "@itfixer199",
    followers: "28.0K",
    postsCount: "220+",
    description: "IT Fixer @ 199 is a budget-friendly laptop service platform. We managed their mobile app acquisition funnels and ran creative social discount campaigns.",
    imageUrl: "/images/work-tech.jpg"
  },
  {
    slug: "ftdigitalsolutions",
    clientName: "FT Digital Solutions",
    industry: "Digital Marketing Agency",
    category: "Social Media",
    title: "Corporate branding system and inbound digital consulting leads campaign.",
    services: ["Social Media Marketing", "Branding", "SEO"],
    shortResult: "15K+ Followers",
    instagram: "@ftdigitalsolutions",
    followers: "15.0K",
    postsCount: "140+",
    description: "FT Digital Solutions provides premium social media advertising. We optimized their core brand presentation and developed their automated lead intake grid.",
    imageUrl: "/images/work-healthcare.jpg"
  },

  // --- SOFTWARE / WEB PLATFORMS portfolio ---
  {
    slug: "sport-ims",
    clientName: "Sport-IMS",
    industry: "Sports Event Management SaaS",
    category: "Software",
    title: "An integrated cloud-based sports event scoring and registration system.",
    services: ["Website Development", "Software Design", "CRM Development"],
    shortResult: "Cloud Platform",
    websiteUrl: "https://sport-ims.in",
    description: "Sport-IMS automates competition life cycles, participant registrations, schedule grids, and live real-time score updates for athletic associations.",
    imageUrl: "/images/work-tech.jpg"
  },
  {
    slug: "tnssca",
    clientName: "TNSSCA",
    industry: "Sports Athletics Body",
    category: "Software",
    title: "Official management dashboard for Tamil Nadu Skaters Association.",
    services: ["Website Development", "Software Design", "SEO"],
    shortResult: "Official Portal",
    websiteUrl: "https://tnssca.org",
    description: "Built the official platform for the Tamil Nadu Skaters & Skating Coaches Association to manage registration database, coaches verification, and state championships.",
    imageUrl: "/images/work-realestate.jpg"
  },
  {
    slug: "justvy-global",
    clientName: "Justvy Global Innovations LLP",
    industry: "Cloud & Machine Learning",
    category: "Software",
    title: "Blazing-fast Next.js documentation and interactive corporate scaleup portal.",
    services: ["Website Development", "Branding", "Google Ads"],
    shortResult: "Next.js Experience",
    websiteUrl: "https://justvy.com", // Realistic fallback URL
    description: "Designed a clean, modern digital presence with fast rendering, custom code blocks, and dynamic cloud computing case displays.",
    imageUrl: "/images/work-tech.jpg"
  },
  {
    slug: "skorpion-india",
    clientName: "Skorpion India",
    industry: "Activewear E-commerce",
    category: "Software",
    title: "Shopify catalog integration and high-conversion e-commerce checkout funnel.",
    services: ["E-commerce Development", "E-commerce Marketing", "Website Development"],
    shortResult: "E-Commerce Hub",
    websiteUrl: "https://skorpion.in",
    description: "An online marketplace specializing in activewear, sportswear, and loungewear with responsive product listings and instant cart checkouts.",
    imageUrl: "/images/work-ecommerce.jpg"
  },
  {
    slug: "wencuts",
    clientName: "Wencuts",
    industry: "EdTech & Video Production Academy",
    category: "Software",
    title: "Color grading masterclass portal and premium video editing academy platform.",
    services: ["Website Development", "Branding", "SEO"],
    shortResult: "Education Portal",
    websiteUrl: "https://wencuts.com",
    description: "Designed and built the online course catalog and student enrollment engine for Venkat's masterclass series on color grading.",
    imageUrl: "/images/work-education.jpg"
  }
];
