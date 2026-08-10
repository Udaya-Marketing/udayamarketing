"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { trackEvent } from "@/utils/analytics";

export default function Footer() {
  const exploreLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Work", href: "/work" },
    { name: "Insights", href: "/insights" },
    { name: "Careers", href: "/careers" },
    { name: "Contact", href: "/contact" }
  ];

  const serviceLinks = [
    { name: "SEO", href: "/services/seo" },
    { name: "Google Ads", href: "/services/google-ads" },
    { name: "Meta Ads", href: "/services/meta-ads" },
    { name: "Facebook Ads", href: "/services/facebook-ads" },
    { name: "Instagram Ads", href: "/services/instagram-ads" },
    { name: "YouTube Ads", href: "/services/youtube-ads" },
    { name: "Social Media Marketing", href: "/services/social-media-marketing" },
    { name: "Website Development", href: "/services/website-development" },
    { name: "E-commerce Development", href: "/services/ecommerce-development" },
    { name: "Mobile App Development", href: "/services/app-development" },
    { name: "Branding", href: "/services/branding" }
  ];

  const locationLinks = [
    { name: "Chennai", href: "/digital-marketing-agency-chennai" },
    { name: "Namakkal", href: "/digital-marketing-agency-namakkal" },
    { name: "Karur", href: "/digital-marketing-agency-karur" }
  ];

  const socialLinks = [
    {
      name: "Instagram",
      href: "https://instagram.com",
      icon: ({ className }: { className?: string }) => (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
        </svg>
      )
    },
    {
      name: "Facebook",
      href: "https://facebook.com",
      icon: ({ className }: { className?: string }) => (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 2h-3a5 5 0 0 0 -5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
        </svg>
      )
    },
    {
      name: "YouTube",
      href: "https://youtube.com",
      icon: ({ className }: { className?: string }) => (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path>
          <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon>
        </svg>
      )
    },
    {
      name: "LinkedIn",
      href: "https://linkedin.com",
      icon: ({ className }: { className?: string }) => (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
          <rect x="2" y="9" width="4" height="12"></rect>
          <circle cx="4" cy="4" r="2"></circle>
        </svg>
      )
    }
  ];

  return (
    <footer className="bg-primary text-white pt-20 pb-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-5 gap-12 mb-16">
        {/* Brand identity column */}
        <div className="md:col-span-2 space-y-6">
          <Link href="/" className="relative h-22 w-40 flex items-center bg-white/5 p-2 rounded-sm">
            <Image
              src="/logo.png"
              alt="Udaya Marketing Logo"
              fill
              sizes="192px"
              className="object-contain object-left invert px-2 "
            />
          </Link>
          <div className="space-y-2">
            <p className="text-xl font-bold tracking-tight text-white/90">GROW WITH PURPOSE</p>
            <p className="text-gray-400 text-sm max-w-sm leading-relaxed">
              Strategy, creativity and performance marketing designed to turn attention into meaningful business growth.
            </p>
          </div>
          <div className="flex items-center space-x-4">
            {socialLinks.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent("social_click", { platform: social.name })}
                  className="p-2.5 rounded-full border border-white/10 hover:border-accent hover:text-accent transition-colors duration-300"
                  aria-label={`Follow us on ${social.name}`}
                >
                  <Icon className="w-4 h-4" />
                </a>
              );
            })}
          </div>
        </div>

        {/* Explore navigation column */}
        <div className="space-y-4">
          <h4 className="text-xs uppercase tracking-widest text-gray-500 font-semibold">Explore</h4>
          <ul className="space-y-2.5">
            {exploreLinks.map((link) => (
              <li key={link.name}>
                <Link
                  href={link.href}
                  onClick={() => trackEvent("footer_click", { type: "explore", label: link.name })}
                  className="text-sm text-gray-400 hover:text-white transition-colors duration-200"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services navigation column */}
        <div className="space-y-4">
          <h4 className="text-xs uppercase tracking-widest text-gray-500 font-semibold">Services</h4>
          <ul className="space-y-2.5">
            {serviceLinks.map((link) => (
              <li key={link.name}>
                <Link
                  href={link.href}
                  onClick={() => trackEvent("footer_click", { type: "service", label: link.name })}
                  className="text-sm text-gray-400 hover:text-white transition-colors duration-200"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Locations navigation column */}
        <div className="space-y-4">
          <h4 className="text-xs uppercase tracking-widest text-gray-500 font-semibold">Locations</h4>
          <ul className="space-y-2.5">
            {locationLinks.map((link) => (
              <li key={link.name}>
                <Link
                  href={link.href}
                  onClick={() => trackEvent("footer_click", { type: "location", label: link.name })}
                  className="text-sm text-gray-400 hover:text-white transition-colors duration-200"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Divider */}
      <div className="max-w-7xl mx-auto px-6 border-t border-white/10 my-8"></div>

      {/* Bottom links and legal */}
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between text-xs text-gray-500 space-y-4 md:space-y-0">
        <div>
          <p>© 2026 UDAYA MARKETING. All rights reserved.</p>
        </div>
        <div className="flex items-center space-x-6">
          <Link href="/privacy" className="hover:text-white transition-colors">
            Privacy Policy
          </Link>
          <Link href="/terms" className="hover:text-white transition-colors">
            Terms & Conditions
          </Link>
          <Link href="/privacy#cookies" className="hover:text-white transition-colors">
            Cookie Policy
          </Link>
        </div>
      </div>
    </footer>
  );
}
