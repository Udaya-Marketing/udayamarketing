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
    imageUrl: "/images/tamilnadu-shop-laptop.png"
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
  },
  {
    slug: "cinigama",
    clientName: "Cinigama",
    industry: "Wedding Photography & Cinematic Films",
    title: "Building a Premium Wedding Brand Through Digital Experiences and Strategic Marketing.",
    services: ["Website Development", "Search Engine Optimization", "Social Media Marketing", "Digital Brand Positioning", "Digital Advertising", "Content Creation"],
    challenge: "Cinigama needed a professional online presence that could communicate its creative quality, showcase its wedding portfolio and establish credibility among potential clients.",
    objective: "Establish a premium digital experience and a stronger foundation for discovering Cinigama's wedding photography and cinematic film services.",
    strategy: "We combined website development with digital marketing focused on brand awareness, online visibility and meaningful connections with couples planning their weddings.",
    execution: "We developed a dedicated website showcasing Cinigama's wedding photography, cinematic films, creative services and wedding stories. Ongoing digital marketing activities support brand awareness, audience engagement and relevant customer discovery.",
    creativeApproach: "The website and digital presentation use Cinigama's real wedding imagery and cinematic visual language, with clear storytelling that communicates the quality and emotion behind each service.",
    results: [
      { value: "Stronger", label: "Digital Brand Presence" },
      { value: "Professional", label: "Website Experience" },
      { value: "Expanded", label: "Digital Reach" }
    ],
    keyLearnings: [
      "A premium digital experience communicates the value of creative services.",
      "A well-structured website creates a strong foundation for digital marketing.",
      "Consistent online marketing helps build brand recognition and customer trust."
    ],
    imageUrl: "/images/cinigama-wedding.jpg"
  },
  {
    slug: "cafe-munnar",
    clientName: "Cafe Munnar",
    industry: "Restaurant & Hospitality",
    title: "Bringing a Local Cafe Closer to More Customers Through Digital Experiences and Marketing.",
    services: ["Website Development", "SEO", "Social Media Marketing", "Digital Advertising", "Content Creation", "Local Business Visibility"],
    challenge: "Cafe Munnar needed a digital presence that could communicate its identity, showcase its food and offers and connect with customers searching for dining experiences.",
    objective: "Present the restaurant professionally online and strengthen local discovery through a consistent digital marketing approach.",
    strategy: "We combined website development with ongoing digital promotion focused on local visibility, menu and offer presentation, customer engagement and consistent brand communication.",
    execution: "We designed and developed a website presenting Cafe Munnar's menu, signature dishes, restaurant experience, special offers and contact information. Digital marketing activities include social media presence, promotional creatives and online content.",
    creativeApproach: "Brand-specific menu photography and the cafe's own visual identity provide a direct, authentic representation of the food and dining experience.",
    results: [
      { value: "Enhanced", label: "Online Brand Presence" },
      { value: "Improved", label: "Local Brand Awareness" },
      { value: "Stronger", label: "Customer Engagement" }
    ],
    keyLearnings: [
      "Consistent digital promotion helps local restaurants remain visible.",
      "Website and social media work together to communicate the restaurant experience.",
      "Strategic promotion of food, offers and experiences helps encourage customer interest."
    ],
    imageUrl: "/images/cafe-munnar-logo.jpg"
  },
  {
    slug: "frameji",
    clientName: "Frameji",
    industry: "E-commerce & Personalised Photo Frames",
    title: "From 4 Posts to 5K Followers: Building Frameji to 12K in 7 Days.",
    services: ["Social Media Marketing", "Content Strategy", "Creative Production", "Digital Advertising", "Community Engagement", "E-commerce Marketing"],
    challenge: "Frameji needed to stand out quickly in a crowded gifting and home decor market. Its challenge was not simply to showcase personalised photo frames, but to turn emotional, highly shareable memories into a fast-growing social media community and relevant buying attention.",
    objective: "Create a high-impact seven-day content sprint that could build immediate brand awareness, attract the right audience and convert social attention into measurable follower growth.",
    strategy: "We treated every post as part of one connected campaign. Instead of publishing isolated product updates, we built a repeatable storytelling system around meaningful moments, personalised products and strong emotional hooks. Clear calls to follow, save and engage helped move viewers from passive interest to active community participation.",
    execution: "Our team planned six purposeful posts and distributed them across a seven-day campaign. The first four posts focused on strong hooks, relatable memory-led stories and standout product presentation, helping Frameji reach 5K followers in just four posts. Two follow-up posts sustained the momentum with fresh creative angles, community interaction and consistent brand recall, growing the account to 12K followers within the seven-day period.",
    creativeApproach: "A warm, people-first visual style made each frame feel personal rather than promotional. Consistent typography, emotional captions, close-up product details and direct audience prompts created a recognisable brand experience across the entire campaign.",
    results: [
      { value: "5K", label: "Followers in 4 Posts" },
      { value: "12K", label: "Followers in 6 Posts" },
      { value: "7 Days", label: "Complete Growth Sprint" }
    ],
    keyLearnings: [
      "Emotion-led product stories make personalised brands easier to remember and share.",
      "A clear creative strategy can turn a small series of posts into concentrated audience growth.",
      "Consistent calls to engage, combined with active community management, help sustained attention become real followers.",
      "The strongest growth comes when content, creative direction and audience interaction work as one campaign."
    ],
    imageUrl: "/images/frameji-banner.png"
  },
  {
    slug: "santhiya-vaathu-kadai",
    clientName: "Santhiya Vaathu Kadai",
    industry: "Restaurant & Hospitality",
    title: "Driving Local Restaurant Growth Through Strategic Digital Marketing.",
    services: ["Social Media Marketing", "Digital Advertising", "Content Creation", "Promotional Creatives", "Local Brand Awareness"],
    challenge: "Santhiya Vaathu Kadai wanted to reach more people in and around Namakkal, improve its local brand presence and encourage customers to explore its restaurant offerings.",
    objective: "Strengthen local restaurant awareness and customer engagement through consistent digital marketing and promotional communication.",
    strategy: "We used a local business-oriented strategy centred on engaging content, promotional creatives and digital campaigns that connect the restaurant with relevant nearby audiences.",
    execution: "We worked on social media content, promotional creatives and online campaigns that communicate the restaurant's food offerings and strengthen recognition in the local market. These activities contributed to improved sales compared with the restaurant's previous performance.",
    creativeApproach: "The campaign presentation uses consistent restaurant-focused messaging and brand-relevant food and promotional visuals, supporting recognition across social and digital channels.",
    results: [
      { value: "Increased", label: "Sales vs Previous Period" },
      { value: "Improved", label: "Local Brand Awareness" },
      { value: "Stronger", label: "Customer Engagement" }
    ],
    keyLearnings: [
      "Local restaurants can use digital marketing to reach customers beyond their existing walk-in audience.",
      "Consistent promotional activities help maintain brand visibility.",
      "Targeted marketing and engaging content can contribute to improved customer interest and sales."
    ],
    imageUrl: "/images/work-hospitality.jpg"
  },
  {
    slug: "sellam-associates",
    clientName: "Sellam Associates",
    industry: "Financial Services & Insurance Guidance",
    title: "Turning Digital Visibility into Direct Customer Enquiries.",
    services: ["Website Development", "SEO", "Social Media Marketing", "Digital Advertising", "Content Strategy", "Lead Generation"],
    challenge: "Sellam Associates needed a professional online platform to explain its services, establish credibility and make it easier for potential customers to contact the business directly.",
    objective: "Build a clear, credible digital presence and increase direct enquiry opportunities through website and marketing channels.",
    strategy: "We combined a professional website with ongoing digital marketing to improve online visibility, communicate service information clearly and provide accessible enquiry opportunities.",
    execution: "We developed a dedicated website presenting business information, insurance-related services, customer support details, career opportunities and contact information. Ongoing marketing supports brand awareness and service communication.",
    creativeApproach: "The site uses a professional, locally relevant visual presentation with clear service categories and prominent contact paths that make it easier for customers to take the next step.",
    results: [
      { value: "Increased", label: "Direct Customer Enquiries" },
      { value: "Improved", label: "Online Brand Visibility" },
      { value: "Professional", label: "Digital Presence" }
    ],
    keyLearnings: [
      "A professional website helps establish credibility and communicate services effectively.",
      "Clear service information makes it easier for potential customers to take the next step.",
      "Digital marketing combined with accessible enquiry channels can support lead generation and business growth."
    ],
    imageUrl: "/images/sellam-associates.png"
  }
];
