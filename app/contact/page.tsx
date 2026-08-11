import { Metadata } from "next";
import ContactClient from "./ContactClient";

export const metadata: Metadata = {
  title: "Contact Us & Free Audits | UDAYA MARKETING",
  description: "Get in touch with UDAYA MARKETING. Request a customized campaign audit or strategic growth blueprint for your company.",
  alternates: {
    canonical: "https://udayamarketing.com/contact"
  },
  openGraph: {
    title: "Contact Us & Free Audits | UDAYA MARKETING",
    description: "Get in touch with UDAYA MARKETING. Request a customized campaign audit or strategic growth blueprint for your company.",
    url: "https://udayamarketing.com/contact"
  }
};

export default function ContactPage() {
  return <ContactClient />;
}
