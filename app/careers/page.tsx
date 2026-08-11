import { Metadata } from "next";
import CareersClient from "./CareersClient";

export const metadata: Metadata = {
  title: "Careers & Open Roles | UDAYA MARKETING",
  description: "Join UDAYA MARKETING's remote/hybrid growth agency. Explore open positions for developers, SEO experts, designers, and ads managers.",
  alternates: {
    canonical: "https://udayamarketing.com/careers"
  },
  openGraph: {
    title: "Careers & Open Roles | UDAYA MARKETING",
    description: "Join UDAYA MARKETING's remote/hybrid growth agency. Explore open positions for developers, SEO experts, designers, and ads managers.",
    url: "https://udayamarketing.com/careers"
  }
};

export default function CareersPage() {
  return <CareersClient />;
}
