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
  { key: "whatsapp-marketing", name: "WhatsApp Marketing", desc: "Automate customer support notifications and broadcast newsletters." }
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

export const areasList = [
  { key: "namakkal", name: "Namakkal", tagline: "the logistics and poultry capital" },
  { key: "rasipuram", name: "Rasipuram", tagline: "famous for ghee, silk textiles, and education" },
  { key: "paramathivelur", name: "Paramathivelur", tagline: "the agricultural and riverfront trading town" },
  { key: "thiruchengode", name: "Thiruchengode", tagline: "celebrated for borewell rig logistics and handlooms" },
  { key: "kollihills", name: "Kollihills", tagline: "the hill country of medicinal herbs and organic farms" },
  { key: "senthamangalam", name: "Senthamangalam", tagline: "the agrarian gateway town of Namakkal district" },
  { key: "erumapatty", name: "Erumapatty", tagline: "a rapidly growing agricultural trading marketplace" },
  { key: "kumarapalayam", name: "Kumarapalayam", tagline: "the textile processing and manufacturing city" }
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
