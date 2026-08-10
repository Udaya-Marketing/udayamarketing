"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowRight } from "lucide-react";
import { trackEvent } from "@/utils/analytics";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on page change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Work", href: "/work" },
    { name: "Insights", href: "/insights" },
    { name: "Contact", href: "/contact" }
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-premium border-b border-gray-100/40 bg-white/80 backdrop-blur-md ${
          scrolled ? "py-4 shadow-sm" : "py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo on Left */}
          <Link href="/" className="relative h-10 w-44 flex items-center">
            <Image
              src="/logo.png"
              alt="Udaya Marketing Logo"
              fill
              sizes="176px"
              className="object-contain object-left"
              priority
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => trackEvent("nav_click", { destination: link.name })}
                  className={`text-sm font-medium transition-colors hover:text-accent ${
                    isActive ? "text-accent" : "text-primary"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* CTA on Right */}
          <div className="hidden md:flex items-center">
            <Link
              href="/contact"
              onClick={() => trackEvent("cta_talk_click")}
              className="inline-flex items-center space-x-2 text-sm font-semibold text-primary hover:text-accent transition-colors group"
            >
              <span>Let's Talk</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Hamburger Menu on Mobile */}
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="md:hidden p-2 -mr-2 text-primary hover:text-accent transition-colors"
            aria-label="Open navigation menu"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </header>

      {/* Full-screen Mobile Drawer */}
      <div
        className={`fixed inset-0 z-50 bg-white transition-all duration-500 ease-in-out md:hidden ${
          mobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        {/* Mobile Header Inside Drawer */}
        <div className="flex items-center justify-between px-6 py-6 border-b border-gray-100">
          <Link href="/" className="relative h-10 w-44 flex items-center">
            <Image
              src="/logo.png"
              alt="Udaya Marketing Logo"
              fill
              sizes="176px"
              className="object-contain object-left"
            />
          </Link>
          <button
            onClick={() => setMobileMenuOpen(false)}
            className="p-2 -mr-2 text-primary hover:text-accent transition-colors"
            aria-label="Close navigation menu"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Mobile Links */}
        <nav className="flex flex-col justify-between h-[calc(100vh-88px)] px-6 py-12">
          <div className="flex flex-col space-y-6">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => trackEvent("nav_click", { destination: link.name })}
                  className={`text-3xl font-bold tracking-tight transition-colors hover:text-accent ${
                    isActive ? "text-accent" : "text-primary"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>

          <div>
            <Link
              href="/contact"
              className="w-full inline-flex items-center justify-center space-x-2 py-4 bg-primary text-white text-sm font-semibold hover:bg-accent transition-colors group"
            >
              <span>Let's Talk</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </nav>
      </div>
    </>
  );
}
