export interface Service {
  slug: string;
  number: string;
  title: string;
  shortDescription: string;
  description: string;
  deliverables: string[];
  cta: string;
  iconName: string;
}

export const services: Service[] = [
  {
    slug: "digital-marketing",
    number: "01",
    title: "Digital Marketing",
    shortDescription: "End-to-end digital marketing campaigns that drive business outcomes.",
    description: "Align your brand presence with customers at every stage of their buyer journey. We combine strategic planning, market audits, multi-channel media buys, and rigorous analysis to deliver consistent revenue.",
    deliverables: [
      "Digital Marketing Strategy",
      "Digital Marketing Consulting",
      "Local Digital Marketing",
      "Lead Generation Systems",
      "Customer Acquisition Funnels"
    ],
    cta: "Start Your Digital Program",
    iconName: "TrendingUp"
  },
  {
    slug: "seo",
    number: "02",
    title: "SEO (Search Engine Optimization)",
    shortDescription: "Drive high-intent organic traffic that converts into long-term clients.",
    description: "Rank at the top of Google for terms that actually generate revenue. We optimize your technical foundation, author high-quality semantic content clusters, and build authority signals.",
    deliverables: [
      "Technical SEO Audits",
      "On-Page SEO Optimization",
      "Off-Page Link Building",
      "E-commerce SEO Systems",
      "Keyword & Search Intent Research"
    ],
    cta: "Improve Organic Rankings",
    iconName: "Search"
  },
  {
    slug: "local-seo",
    number: "03",
    title: "Local SEO",
    shortDescription: "Dominate local searches and attract customers in Namakkal and Karur.",
    description: "Position your business in front of local buyers the exact moment they search. We build local visibility, optimize map listings, manage customer reviews, and align directory citations.",
    deliverables: [
      "Google Business Profile Optimization",
      "Local Citation Auditing",
      "Review Acquisition Strategies",
      "Localized Content Clusters",
      "Namakkal & Karur Geographic Targeting"
    ],
    cta: "Capture Local Traffic",
    iconName: "MapPin"
  },
  {
    slug: "google-ads",
    number: "04",
    title: "Google Ads Management",
    shortDescription: "Reach active buyers with search, display, shopping and video campaigns.",
    description: "Deploy ad budgets efficiently to capture immediate purchase intent. We build tightly structured campaigns, optimize bidding keywords, write engaging copies, and maximize your conversions.",
    deliverables: [
      "Google Search Ads",
      "Google Display Network Ads",
      "Google Shopping Campaign Setup",
      "Remarketing Ad Campaigns",
      "Keyword Bidding Optimization"
    ],
    cta: "Talk About Google Ads",
    iconName: "Target"
  },
  {
    slug: "meta-ads",
    number: "05",
    title: "Meta Ads Management",
    shortDescription: "Scale your revenue across Facebook and Instagram with custom targeting.",
    description: "Engage prospects throughout social channels. We build optimized target groups, deploy scroll-stopping creatives, implement server-side tracking, and run rapid testing systems.",
    deliverables: [
      "Facebook & Instagram Ads",
      "Lead Generation Ads",
      "Social Catalog Ad Setup",
      "Custom & Lookalike Audiences",
      "ROAS Scaling Models"
    ],
    cta: "Start Meta Ads",
    iconName: "Share2"
  },
  {
    slug: "facebook-ads",
    number: "06",
    title: "Facebook Ads",
    shortDescription: "Harness Facebook's audience network to acquire leads and sales.",
    description: "Acquire customers through Facebook's extensive demographic filters. We design high-CTR visuals, script hooks, build lead form funnels, and design retargeting lists.",
    deliverables: [
      "Lead Generation Forms",
      "Instant Experience Ads",
      "Custom Retargeting Ads",
      "Engagement & Brand Reach",
      "A/B Variable Copy Tests"
    ],
    cta: "Grow on Facebook",
    iconName: "Facebook"
  },
  {
    slug: "instagram-ads",
    number: "07",
    title: "Instagram Ads",
    shortDescription: "Attract visual buyers with Stories, Reels, and Explore ads.",
    description: "Showcase your products inside aesthetic mobile experiences. We help client brands build visual trust through vertical videos, influencer styling, and shop placements.",
    deliverables: [
      "Reels Video Ads",
      "Stories Visual Sequences",
      "Shop & Catalog Product Ads",
      "Influencer Brand Collaborations",
      "Aesthetic Direct Campaigns"
    ],
    cta: "Launch Instagram Campaigns",
    iconName: "Instagram"
  },
  {
    slug: "youtube-ads",
    number: "08",
    title: "YouTube Advertising",
    shortDescription: "Capture consumer attention with high-impact video advertising.",
    description: "Introduce your products using rich video stories. We structure in-stream ads, manage bumper video formats, optimize viewer audiences, and measure direct actions.",
    deliverables: [
      "In-Stream Skippable Ads",
      "Bumper Video Ad Delivery",
      "Custom Intent Video Targeting",
      "Direct Response Video Copies",
      "Video Reach Optimization"
    ],
    cta: "Advertise on YouTube",
    iconName: "Youtube"
  },
  {
    slug: "performance-marketing",
    number: "09",
    title: "Performance Marketing",
    shortDescription: "Deploy data-driven ad programs focused entirely on measurable ROI.",
    description: "No more guessing which ads worked. We structure testing systems, optimize attribution tracking, manage budgets across channels, and scale winning campaigns based on CPA metrics.",
    deliverables: [
      "Multi-Channel Campaign Strategy",
      "Server-Side API Tracking Setup",
      "CPA & Customer CAC Reduction",
      "Creative Sandbox Testing",
      "Multi-Touch Attribution Audits"
    ],
    cta: "Scale Your Ad Performance",
    iconName: "Activity"
  },
  {
    slug: "social-media-marketing",
    number: "10",
    title: "Social Media Marketing",
    shortDescription: "Build active communities and drive engagement on social networks.",
    description: "Position your brand as an industry leader. We create organic visual grids, write engaging copies, manage customer community interactions, and build long-term social value.",
    deliverables: [
      "Organic Grid Content Strategy",
      "Social Community Management",
      "Creative Storyboards & Reels",
      "B2B LinkedIn Positioning",
      "Social Growth Analytics"
    ],
    cta: "Explore Social Marketing",
    iconName: "MessageSquare"
  },
  {
    slug: "website-development",
    number: "11",
    title: "Website Development",
    shortDescription: "Design high-converting, blazing fast digital experiences.",
    description: "Launch a custom-built website optimized for Google rankings, core web speed, and user experience. We build responsive sites, corporate portals, and performance-optimized landing pages.",
    deliverables: [
      "Custom Website Design (UI/UX)",
      "Shopify & WordPress Development",
      "Next.js Fast Web Implementations",
      "Responsive Layout Codebase",
      "Core Web Vitals Optimization"
    ],
    cta: "Build Your Website",
    iconName: "Laptop"
  },
  {
    slug: "ecommerce-development",
    number: "12",
    title: "E-commerce Development",
    shortDescription: "Build modern, fast online stores that convert visitors into sales.",
    description: "Optimize your digital storefront for scale. We design smooth checkout pages, set up shopping catalogs, configure secure payment channels, and build optimized product displays.",
    deliverables: [
      "Shopify & Custom Store Setup",
      "Conversion Optimized Checkouts",
      "Inventory & Payment Integrations",
      "Product Page UX Tuning",
      "Mobile First Store Layouts"
    ],
    cta: "Build Your E-commerce Business",
    iconName: "ShoppingBag"
  },
  {
    slug: "ecommerce-marketing",
    number: "13",
    title: "E-commerce Marketing",
    shortDescription: "Scale your storefront revenue through targeted catalog ads and shopping optimization.",
    description: "Drive sales directly to your product inventory. We align Google Merchant listings, deploy dynamic Meta product ads, set up email flows, and run lifetime-value retention plans.",
    deliverables: [
      "Google Shopping Campaign Setup",
      "Meta Dynamic Catalog Ads",
      "Cart Abandonment Email Nurtures",
      "Product Feed Auditing & Schema",
      "Customer Cohort LTV Expansion"
    ],
    cta: "Scale E-commerce Sales",
    iconName: "Percent"
  },
  {
    slug: "branding",
    number: "14",
    title: "Branding",
    shortDescription: "Build cohesive, premium identity systems for modern companies.",
    description: "Ensure your brand is noticed and remembered. We build visual styles, design logos, compile brand guidelines, and craft key messages that build long-term trust.",
    deliverables: [
      "Brand Strategy & Positioning",
      "Visual Brand Style Guides",
      "Custom Typography & Palettes",
      "Corporate Stationery & Collateral",
      "Brand Voice & Message Outlines"
    ],
    cta: "Build Your Brand Identity",
    iconName: "Layers"
  },
  {
    slug: "content-marketing",
    number: "15",
    title: "Content Marketing",
    shortDescription: "Publish high-quality resources that build trust and organic authority.",
    description: "Establish industry authority. We draft long-form SEO articles, design downloadable lead resources, write email sequences, and distribute educational content.",
    deliverables: [
      "SEO Content Strategy Mapping",
      "Long-form Blog & Article Writing",
      "Email Newsletter Campaigns",
      "Downloadable Lead Magnet Assets",
      "Content Syndication Programs"
    ],
    cta: "Elevate Your Content Strategy",
    iconName: "FileText"
  },
  {
    slug: "lead-generation",
    number: "16",
    title: "Lead Generation",
    shortDescription: "Acquire qualified inbound sales inquiries on autopilot.",
    description: "Keep your sales pipelines filled. We design automated lead captures, optimize form screens, write educational nurtures, and connect prospects straight into your sales pipeline.",
    deliverables: [
      "B2B & B2C Inbound Funnels",
      "Interactive Multi-step Capture Forms",
      "CRM & Pipeline Integrations",
      "Automated Lead Qualification",
      "Sales-Ready Nurture Sequences"
    ],
    cta: "Generate More Qualified Leads",
    iconName: "UserPlus"
  },
  {
    slug: "app-development",
    number: "17",
    title: "Mobile App Development",
    shortDescription: "Custom iOS and Android applications optimized for performance and experience.",
    description: "Build premium, native, and cross-platform mobile apps. From wireframing to App Store and Google Play deployments, we develop fast, secure, and intuitive applications.",
    deliverables: [
      "iOS & Android Development",
      "UI/UX Mobile App Design",
      "Cross-Platform Flutter/React Native",
      "API Integration & Custom Backend",
      "App Store Optimization (ASO)"
    ],
    cta: "Start Your Mobile App",
    iconName: "Smartphone"
  },
  {
    slug: "personal-branding",
    number: "18",
    title: "Personal Branding",
    shortDescription: "Build authority and premium search positioning for founders, executives, and professionals.",
    description: "Establish yourself as a trusted authority in your industry. We build professional profiles, manage strategic LinkedIn grids, draft articles, and optimize personal search listings.",
    deliverables: [
      "LinkedIn Positioning & Content Grids",
      "Founder Profile Audits",
      "Personal Website Design",
      "Thought Leadership Ghostwriting",
      "PR & Interview Placements"
    ],
    cta: "Start Personal Branding",
    iconName: "UserPlus"
  },
  {
    slug: "crm-development",
    number: "19",
    title: "CRM Development",
    shortDescription: "Implement customer relationship pipelines to capture, qualify, and automate sales.",
    description: "Connect your marketing channels directly to your sales pipeline. We build custom sales funnels, automate follow-up tasks, integrate booking tools, and structure lead histories.",
    deliverables: [
      "Custom Lead Pipeline Setup",
      "Automated Email & WhatsApp Triggers",
      "Client Intake Form Integrations",
      "Sales Team Dashboard Setup",
      "Analytical Cohort Reports"
    ],
    cta: "Talk About CRM Solutions",
    iconName: "Layers"
  },
  {
    slug: "email-marketing",
    number: "20",
    title: "Email Marketing",
    shortDescription: "Nurture leads, recover abandoned carts, and build customer loyalty loops.",
    description: "Build a highly profitable communication channel that you own. We design engaging newsletter systems, map out drip sequences, build segment lists, and monitor direct conversions.",
    deliverables: [
      "Automated Drip Campaign Setup",
      "Newsletter Copywriting & Grid Design",
      "Audience List Segmentation",
      "Cart Abandonment Recovery Setup",
      "A/B Headline Performance Testing"
    ],
    cta: "Launch Email Campaigns",
    iconName: "Mail"
  },
  {
    slug: "sms-marketing",
    number: "21",
    title: "SMS Marketing",
    shortDescription: "Reach your local customers instantly with targeted promotion alerts and booking updates.",
    description: "Deploy hyper-direct alerts that reach customers where they look first. We set up fast SMS gateways, compile clean customer contact files, draft brief high-impact texts, and direct them into your lead sheets.",
    deliverables: [
      "Local Campaign Alerts Setup",
      "High-Conversion SMS Copywriting",
      "Audience Contact List Sourcing",
      "Transactional Notification Integrations",
      "Opt-out & Compliance Setup"
    ],
    cta: "Launch SMS Campaigns",
    iconName: "MessageSquare"
  },
  {
    slug: "facebook-and-instagram-ads",
    number: "22",
    title: "Facebook & Instagram Ads",
    shortDescription: "Harness the full target audience scope of Meta's social network platforms.",
    description: "Establish a dominant social authority position. We build target buyer personas, design high-CTR image/video creatives, set up tracking pixels, and refine your ROAS metrics.",
    deliverables: [
      "Creative Copy & Visual Design Sets",
      "Pixel & CAPI Server-side Tracking",
      "Lookalike & Custom Audience Building",
      "Funnel Optimization & Ad Allocations",
      "Detailed Conversion Dashboards"
    ],
    cta: "Advertise on Meta",
    iconName: "Share2"
  },
  {
    slug: "whatsapp-marketing",
    number: "23",
    title: "WhatsApp Marketing",
    shortDescription: "Automate customer support notifications and broadcast targeted promotional messages.",
    description: "Engage your customer community inside their primary messaging application. We build custom conversational automation, configure broad transactional broadcasts, and direct leads straight into sales pipelines.",
    deliverables: [
      "WhatsApp Chatbot Automations",
      "Broadcast Newsletter Campaigns",
      "Transactional Status Updates",
      "Custom CTA Button Integrations",
      "Lead Qualification Scripts"
    ],
    cta: "Start WhatsApp Marketing",
    iconName: "MessageSquare"
  },
  {
    slug: "wedding-videography",
    number: "24",
    title: "Wedding Videography",
    shortDescription: "Cinematic wedding films that capture the emotion and story of your special day.",
    description: "Transform your wedding day into a stunning cinematic experience. We combine storytelling, high-definition camera capture, creative sound design, and premium grading to create wedding films you will cherish forever.",
    deliverables: [
      "Cinematic Wedding Highlight Film",
      "Full-Length Ceremony Video",
      "Teaser Reels & Social Clips",
      "Professional Sound & Audio Capture",
      "4K High-Resolution Master Files"
    ],
    cta: "Book Wedding Videography",
    iconName: "Video"
  },
  {
    slug: "wedding-photography",
    number: "25",
    title: "Wedding Photography",
    shortDescription: "Aesthetic wedding photos capturing candid emotions and beautiful details.",
    description: "Document every precious milestone of your wedding with premium photography. We focus on candid portraits, detailed layouts, and emotional captures, ensuring every frame is a timeless work of art.",
    deliverables: [
      "Candid & Portrait Wedding Coverage",
      "High-Resolution Edited Digital Gallery",
      "Premium Crafted Wedding Albums",
      "Pre-Wedding & Engagement Shoot",
      "Drone & Aerial Photography"
    ],
    cta: "Book Wedding Photography",
    iconName: "Camera"
  },
  {
    slug: "event-videography",
    number: "26",
    title: "Event Videography",
    shortDescription: "High-impact video coverage for corporate events, parties, and milestones.",
    description: "Professional video production for corporate summits, product launches, family milestones, and social parties. We deliver engaging highlights and high-definition event coverage.",
    deliverables: [
      "Event Highlight Reel & Social Promos",
      "Multi-Camera Keynote Video Capture",
      "Attendee Interviews & Testimonials",
      "Fast-Turnaround Event Clips",
      "Professional On-Site Sound Recording"
    ],
    cta: "Book Event Videography",
    iconName: "Video"
  },
  {
    slug: "event-photography",
    number: "27",
    title: "Event Photography",
    shortDescription: "Professional coverage capturing key moments at corporate and social events.",
    description: "Document your corporate meetings, launch events, private parties, and public festivals. We provide prompt, polished event images ready for press releases, social media, and internal reviews.",
    deliverables: [
      "Corporate Event Photo Coverage",
      "Same-Day Edit Select Files",
      "Aesthetic Candid & Group Pictures",
      "High-Resolution Press-Ready Gallery",
      "Optimized Media Formatting"
    ],
    cta: "Book Event Photography",
    iconName: "Camera"
  }
];
