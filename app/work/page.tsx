import { Metadata } from "next";
import WorkClient from "./WorkClient";

export const metadata: Metadata = {
  title: "Client Portfolio & Project Showcase | UDAYA MARKETING",
  description: "Browse our select work and creative portfolios. Review live digital campaigns, branding systems, and Next.js platforms we created for our clients.",
  alternates: {
    canonical: "https://udayamarketing.com/work"
  },
  openGraph: {
    title: "Client Portfolio & Project Showcase | UDAYA MARKETING",
    description: "Browse our select work and creative portfolios. Review live digital campaigns, branding systems, and Next.js platforms we created for our clients.",
    url: "https://udayamarketing.com/work"
  }
};

export default function WorkPage() {
  return <WorkClient />;
}
