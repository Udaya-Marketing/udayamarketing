"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { trackEvent } from "@/utils/analytics";

export default function ContactForm() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    website: "",
    service: "",
    budget: "",
    message: ""
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    trackEvent("contact_form_submit", {
      service: formData.service,
      budget: formData.budget
    });
    // Simulate API request
    setFormSubmitted(true);
  };

  if (formSubmitted) {
    return (
      <div className="bg-primary text-white p-8 md:p-12 text-center flex flex-col items-center justify-center space-y-6">
        <CheckCircle2 className="w-16 h-16 text-accent" />
        <div className="space-y-2">
          <h3 className="text-2xl font-bold uppercase tracking-tight">ENQUIRY RECEIVED</h3>
          <p className="text-gray-400 max-w-sm mx-auto text-sm">
            Thank you for reaching out to Udaya Marketing. Our growth strategy team will review your project details and get back to you within 24 hours.
          </p>
        </div>
        <button
          onClick={() => setFormSubmitted(false)}
          className="text-xs uppercase tracking-widest font-bold text-accent hover:text-white transition-colors"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 bg-white p-8 md:p-10 border border-gray-100">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Name */}
        <div className="space-y-2">
          <label htmlFor="name" className="text-xs uppercase tracking-widest font-semibold text-primary">
            Your Name *
          </label>
          <input
            type="text"
            id="name"
            name="name"
            required
            value={formData.name}
            onChange={handleChange}
            placeholder="John Doe"
            className="w-full px-4 py-3 bg-gray-50 border border-gray-150 focus:border-accent focus:bg-white focus:outline-none text-sm transition-all rounded-none"
          />
        </div>

        {/* Company */}
        <div className="space-y-2">
          <label htmlFor="company" className="text-xs uppercase tracking-widest font-semibold text-primary">
            Company Name
          </label>
          <input
            type="text"
            id="company"
            name="company"
            value={formData.company}
            onChange={handleChange}
            placeholder="Acme Corp"
            className="w-full px-4 py-3 bg-gray-50 border border-gray-150 focus:border-accent focus:bg-white focus:outline-none text-sm transition-all rounded-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Email */}
        <div className="space-y-2">
          <label htmlFor="email" className="text-xs uppercase tracking-widest font-semibold text-primary">
            Email Address *
          </label>
          <input
            type="email"
            id="email"
            name="email"
            required
            value={formData.email}
            onChange={handleChange}
            placeholder="hello@company.com"
            className="w-full px-4 py-3 bg-gray-50 border border-gray-150 focus:border-accent focus:bg-white focus:outline-none text-sm transition-all rounded-none"
          />
        </div>

        {/* Phone */}
        <div className="space-y-2">
          <label htmlFor="phone" className="text-xs uppercase tracking-widest font-semibold text-primary">
            Phone Number
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="+91 98765 43210"
            className="w-full px-4 py-3 bg-gray-50 border border-gray-150 focus:border-accent focus:bg-white focus:outline-none text-sm transition-all rounded-none"
          />
        </div>
      </div>

      {/* Website */}
      <div className="space-y-2">
        <label htmlFor="website" className="text-xs uppercase tracking-widest font-semibold text-primary">
          Current Website (if applicable)
        </label>
        <input
          type="url"
          id="website"
          name="website"
          value={formData.website}
          onChange={handleChange}
          placeholder="https://company.com"
          className="w-full px-4 py-3 bg-gray-50 border border-gray-150 focus:border-accent focus:bg-white focus:outline-none text-sm transition-all rounded-none"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Service Required */}
        <div className="space-y-2">
          <label htmlFor="service" className="text-xs uppercase tracking-widest font-semibold text-primary">
            Service Required *
          </label>
          <select
            id="service"
            name="service"
            required
            value={formData.service}
            onChange={handleChange}
            className="w-full px-4 py-3 bg-gray-50 border border-gray-150 focus:border-accent focus:bg-white focus:outline-none text-sm transition-all rounded-none appearance-none"
          >
            <option value="">Select a service</option>
            <option value="digital-strategy">Digital Strategy</option>
            <option value="performance-marketing">Performance Marketing</option>
            <option value="seo">Search Engine Optimization</option>
            <option value="social-media">Social Media Marketing</option>
            <option value="branding">Branding & Creative</option>
            <option value="web-design">Website & Landing Pages</option>
            <option value="analytics">Marketing Analytics</option>
          </select>
        </div>

        {/* Budget */}
        <div className="space-y-2">
          <label htmlFor="budget" className="text-xs uppercase tracking-widest font-semibold text-primary">
            Monthly Budget Range *
          </label>
          <select
            id="budget"
            name="budget"
            required
            value={formData.budget}
            onChange={handleChange}
            className="w-full px-4 py-3 bg-gray-50 border border-gray-150 focus:border-accent focus:bg-white focus:outline-none text-sm transition-all rounded-none appearance-none"
          >
            <option value="">Select budget range</option>
            <option value="less-than-50k">Less than ₹50,000 / month</option>
            <option value="50k-150k">₹50,000 - ₹1,50,000 / month</option>
            <option value="150k-300k">₹1,50,000 - ₹3,00,000 / month</option>
            <option value="more-than-300k">₹3,00,000+ / month</option>
          </select>
        </div>
      </div>

      {/* Message */}
      <div className="space-y-2">
        <label htmlFor="message" className="text-xs uppercase tracking-widest font-semibold text-primary">
          Tell us about your project
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          value={formData.message}
          onChange={handleChange}
          placeholder="Briefly describe your business, goals, and what you are trying to achieve..."
          className="w-full px-4 py-3 bg-gray-50 border border-gray-150 focus:border-accent focus:bg-white focus:outline-none text-sm transition-all rounded-none resize-none"
        ></textarea>
      </div>

      <button
        type="submit"
        className="w-full inline-flex items-center justify-center space-x-2 py-4 bg-primary text-white text-sm font-semibold hover:bg-accent transition-colors duration-300 group"
      >
        <span>Send Enquiry</span>
        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
      </button>
    </form>
  );
}
