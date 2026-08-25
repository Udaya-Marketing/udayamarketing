export interface LocalSEOCombination {
  slug: string;
  adjective: string;
  serviceKey: string;
  serviceName: string;
  nicheKey: string;
  nicheName: string;
  areaKey: string;
  areaName: string;
}

export const adjectives = ["best", "top", "premium", "reliable", "leading"];

export const servicesList = [
  { key: "digital-marketing", name: "Digital Marketing", desc: "Acquire customers through search, social, and programmatic ad campaigns." },
  { key: "performance-marketing", name: "Performance Marketing", desc: "Data-driven ad campaigns focused on measurable growth and ROI." },
  { key: "social-media-marketing", name: "Social Media Marketing", desc: "Build active communities, manage organic pages, and run targeted social ads." },
  { key: "personal-branding", name: "Personal Branding", desc: "Build authority and positioning for founders, doctors, and executives." },
  { key: "ecommerce-development", name: "E-commerce Development", desc: "Launch fast online stores with custom checkout funnels and payments." },
  { key: "website-development", name: "Website Development", desc: "Build custom Next.js, WordPress and Shopify business websites." },
  { key: "app-development", name: "App Development", desc: "Design and build fast, responsive mobile apps for iOS and Android." },
  { key: "crm-development", name: "CRM Development", desc: "Implement custom customer relationship pipelines to automate sales." },
  { key: "email-marketing", name: "Email Marketing", desc: "Nurture leads, recover abandoned carts, and build loyalty loops." },
  { key: "sms-marketing", name: "SMS Marketing", desc: "Send immediate promotion alerts, booking updates, and discounts." },
  { key: "google-ads", name: "Google Ads", desc: "Capture search intent and scale sales with Google Search & Shopping Ads." },
  { key: "youtube-ads", name: "YouTube Ads", desc: "Engage prospects using video story ads and retargeting sequences." },
  { key: "meta-ads", name: "Meta Ads", desc: "Scale business inquiries across Facebook and Instagram networks." },
  { key: "facebook-and-instagram-ads", name: "Facebook and Instagram Ads", desc: "Launch high-CTR lead-gen forms and catalog advertising campaigns." },
  { key: "whatsapp-marketing", name: "WhatsApp Marketing", desc: "Automate customer support notifications and broadcast newsletters." },
  { key: "wedding-videography", name: "Wedding Videography", desc: "Cinematic wedding films that capture the emotion and story of your special day." },
  { key: "wedding-photography", name: "Wedding Photography", desc: "Aesthetic wedding photos capturing candid emotions and beautiful details." },
  { key: "event-videography", name: "Event Videography", desc: "High-impact video coverage for corporate events, parties, and milestones." },
  { key: "event-photography", name: "Event Photography", desc: "Professional coverage capturing key moments at corporate and social events." }
];

export const nichesList = [
  { key: "all-businesses", name: "Businesses", context: "local brands and companies" },
  { key: "realestate", name: "Real Estate Developers", context: "property agencies and developers" },
  { key: "political", name: "Political Campaigns", context: "political leaders and public figures" },
  { key: "hospitals", name: "Hospitals", context: "healthcare centers and clinics" },
  { key: "doctors", name: "Doctors", context: "medical practitioners and specialists" },
  { key: "schools", name: "Schools", context: "primary and secondary educational institutions" },
  { key: "colleges", name: "Colleges", context: "higher education colleges and universities" },
  { key: "constructions", name: "Construction Companies", context: "builders, civil engineers, and developers" },
  { key: "travel-agencies", name: "Travel Agencies", context: "tour operators and travel management companies" },
  { key: "tax-consultancy", name: "Tax Consultancies", context: "accounting firms and taxation professionals" },
  { key: "auditors", name: "Auditors", context: "financial auditing and compliance advisors" },
  { key: "clothing", name: "Clothing Brands", context: "fashion retailers and apparel brands" },
  { key: "silk-saree-stores", name: "Silk Saree Stores", context: "traditional weavers and retail saree showrooms" },
  { key: "jewellers", name: "Jewellers", context: "gold and diamond jewelry retail showrooms" },
  { key: "restaurants", name: "Restaurants", context: "fine dining, local eateries, and food brands" },
  { key: "hotels", name: "Hotels", context: "resorts, boutique hotels, and lodge operators" },
  { key: "hardwares", name: "Hardware Stores", context: "paint, tools, and construction material retailers" },
  { key: "agri-farms", name: "Agri Farms", context: "organic farms, poultry suppliers, and agro industries" }
];

export interface AreaInfo {
  key: string;
  name: string;
  tagline: string;
  district?: "Namakkal" | "Karur" | "Chennai";
}

export const areasList: AreaInfo[] = [
  { key: "chennai", name: "Chennai", tagline: "the SaaS, automotive, and IT capital of South India", district: "Chennai" },
  
  // Namakkal District Places
  { key: "namakkal", name: "Namakkal", tagline: "the logistics and poultry capital", district: "Namakkal" },
  { key: "tiruchengode", name: "Tiruchengode", tagline: "famous for borewell rig logistics and handlooms", district: "Namakkal" },
  { key: "rasipuram", name: "Rasipuram", tagline: "known for silk textiles and education", district: "Namakkal" },
  { key: "kumarapalayam", name: "Kumarapalayam", tagline: "the textile processing and manufacturing city", district: "Namakkal" },
  { key: "pallipalayam", name: "Pallipalayam", tagline: "major spinning mills and paper industry center", district: "Namakkal" },
  { key: "paramathi-velur", name: "Paramathi-Velur", tagline: "agricultural riverfront trading marketplace", district: "Namakkal" },
  { key: "namagiripettai", name: "Namagiripettai", tagline: "famous for starch factories and sago production", district: "Namakkal" },
  { key: "senthamangalam", name: "Senthamangalam", tagline: "the agrarian gateway and farming hub", district: "Namakkal" },
  { key: "vennandur", name: "Vennandur", tagline: "a traditional handloom weaving and sago production hub", district: "Namakkal" },
  { key: "mohanur", name: "Mohanur", tagline: "cooperative sugar mills and riverbank agriculture", district: "Namakkal" },

  // Karur District Places
  { key: "karur", name: "Karur", tagline: "the textile exporter and manufacturing hub", district: "Karur" },
  { key: "kulithalai", name: "Kulithalai", tagline: "the banana cultivation and riverfront farming hub", district: "Karur" },
  { key: "pallapatti", name: "Pallapatti", tagline: "famous for commercial trading and textile garment units", district: "Karur" },
  { key: "aravakurichi", name: "Aravakurichi", tagline: "the drumstick farming and agriculture market capital", district: "Karur" },
  { key: "krishnarayapuram", name: "Krishnarayapuram", tagline: "fertile agricultural lands and local cottage units", district: "Karur" },
  { key: "pugalur", name: "Pugalur", tagline: "home to major paper boards and sugar factories", district: "Karur" },
  { key: "puliyur", name: "Puliyur", tagline: "cements manufacturing and local agro industries", district: "Karur" },
  { key: "nangavaram", name: "Nangavaram", tagline: "traditional wet-land agriculture and paddy cultivation", district: "Karur" },
  { key: "marudur", name: "Marudur", tagline: "riverbed agrarian production and rural trading center", district: "Karur" },
  { key: "uppidamangalam", name: "Uppidamangalam", tagline: "famous for weekly cattle markets and dairy farms", district: "Karur" }
];

// Helper to assign a deterministic adjective based on the keys to avoid duplicates
export function getDeterministicAdjective(service: string, niche: string, area: string): string {
  const hashString = `${service}-${niche}-${area}`;
  let hash = 0;
  for (let i = 0; i < hashString.length; i++) {
    hash = hashString.charCodeAt(i) + ((hash << 5) - hash);
  }
  const index = Math.abs(hash) % adjectives.length;
  return adjectives[index];
}

// Generate the full list of indexable local SEO combinations
export function generateLocalSEOCombinations(): LocalSEOCombination[] {
  const list: LocalSEOCombination[] = [];

  for (const area of areasList) {
    for (const service of servicesList) {
      for (const niche of nichesList) {
        const adjective = getDeterministicAdjective(service.key, niche.key, area.key);
        
        let slug = "";
        if (niche.key === "all-businesses") {
          slug = `${adjective}-${service.key}-in-${area.key}`;
        } else {
          // url format: /<any-adjectives>-<service>-in-<area>
          // where service incorporates the niche, e.g. realestate-digital-marketing-in-namakkal
          slug = `${adjective}-${niche.key}-${service.key}-in-${area.key}`;
        }

        list.push({
          slug,
          adjective,
          serviceKey: service.key,
          serviceName: service.name,
          nicheKey: niche.key,
          nicheName: niche.name,
          areaKey: area.key,
          areaName: area.name
        });
      }
    }
  }

  return list;
}
