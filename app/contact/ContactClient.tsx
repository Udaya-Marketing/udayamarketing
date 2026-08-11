"use client";

import { Mail, Phone, MapPin } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import { trackEvent } from "@/utils/analytics";

export default function ContactClient() {
  const contactDetails = [
    {
      icon: Mail,
      label: "Email Us",
      value: "hello@udayamarketing.com",
      href: "mailto:hello@udayamarketing.com"
    },
    {
      icon: Phone,
      label: "Call Us",
      value: "+91 9208660866",
      href: "tel:+919208660866"
    },
    {
      icon: MapPin,
      label: "Our Office",
      value: "Namakkal, Tamil Nadu, India",
      href: "https://maps.google.com"
    }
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
    <div className="space-y-24 md:space-y-32 pb-24">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 pt-12 md:pt-20">
        <div className="space-y-8 max-w-4xl">
          <span className="text-xs uppercase tracking-widest font-extrabold text-accent bg-accent/5 px-3 py-1.5 rounded-none inline-block">
            CONTACT US
          </span>
          <h1 className="text-4xl md:text-7xl font-bold uppercase tracking-tight leading-[0.95] text-primary">
            LET'S CREATE <br />
            SOMETHING THAT <span className="text-accent">GROWS.</span>
          </h1>
          <p className="text-muted text-lg md:text-xl font-light leading-relaxed max-w-2xl pt-2">
            Tell us about your business, your goals, and what you are trying to achieve. Let's build a systematic roadmap together.
          </p>
        </div>
      </section>

      {/* Main Content Layout */}
      <section className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Side: Contact Information */}
        <div className="lg:col-span-5 space-y-12">
          <div className="space-y-6">
            <h2 className="text-xl font-bold uppercase tracking-tight text-primary">GET IN TOUCH</h2>
            <p className="text-muted text-sm leading-relaxed font-light max-w-sm">
              Have questions about our custom services, audit workflows, or project timelines? Reach out directly or submit your project details.
            </p>
          </div>

          {/* Details list */}
          <div className="space-y-6">
            {contactDetails.map((detail) => {
              const Icon = detail.icon;
              return (
                <div key={detail.label} className="flex items-start space-x-4">
                  <div className="p-3 bg-white border border-gray-150 rounded-none text-accent">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs uppercase font-mono tracking-widest text-gray-400 font-semibold">
                      {detail.label}
                    </p>
                    <a
                      href={detail.href}
                      target={detail.icon === MapPin ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      onClick={() => trackEvent("contact_direct_click", { method: detail.label })}
                      className="text-sm font-bold uppercase tracking-tight text-primary hover:text-accent transition-colors"
                    >
                      {detail.value}
                    </a>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Social connections */}
          <div className="space-y-4 pt-6 border-t border-gray-200 max-w-sm">
            <h4 className="text-xs uppercase tracking-widest font-bold text-gray-400">Connect Online</h4>
            <div className="flex items-center space-x-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent("social_click", { platform: social.name })}
                    className="p-3 bg-white border border-gray-150 text-gray-500 hover:text-accent hover:border-accent/40 transition-colors"
                    aria-label={`Connect with us on ${social.name}`}
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Side: Contact Form */}
        <div className="lg:col-span-7">
          <ContactForm />
        </div>
      </section>
    </div>
  );
}
