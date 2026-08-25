"use client";

import Link from "next/link";
import { ArrowUpRight, Compass, Share2, TrendingUp, Search, FileText, Layers, Image as ImageIcon, Laptop, MousePointer, UserPlus, BarChart3, Users, LucideIcon, Mail, MapPin, Activity, MessageSquare, ShoppingBag, Percent, Smartphone, Camera, Video } from "lucide-react";
import { trackEvent } from "@/utils/analytics";

const iconMap: Record<string, LucideIcon> = {
  Compass,
  Share2,
  TrendingUp,
  Search,
  FileText,
  Layers,
  Image: ImageIcon,
  Laptop,
  MousePointer,
  UserPlus,
  BarChart3,
  Users,
  Mail,
  MapPin,
  Activity,
  MessageSquare,
  ShoppingBag,
  Percent,
  Smartphone,
  Camera,
  Video
};

interface ServiceCardProps {
  number: string;
  title: string;
  description: string;
  slug: string;
  iconName: string;
}

export default function ServiceCard({
  number,
  title,
  description,
  slug,
  iconName
}: ServiceCardProps) {
  const Icon = iconMap[iconName] || Compass;

  return (
    <Link
      href={`/services/${slug}`}
      onClick={() => trackEvent("navigation_portal_click", { type: "service", label: title })}
      className="group block p-8 bg-cardbg border border-gray-150 hover:border-accent/40 transition-premium relative overflow-hidden flex flex-col justify-between min-h-[280px]"
    >
      {/* Subtle line background effect */}
      <div className="absolute top-0 right-0 w-24 h-24 bg-accent/2 rounded-full blur-2xl pointer-events-none group-hover:bg-accent/5 transition-colors"></div>

      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <span className="font-mono text-sm text-gray-400 group-hover:text-accent transition-colors font-medium">
            {number}
          </span>
          <Icon className="w-5 h-5 text-gray-400 group-hover:text-accent transition-colors" />
        </div>
        <div className="space-y-2">
          <h3 className="text-xl font-bold uppercase tracking-tight text-primary">
            {title}
          </h3>
          <p className="text-muted text-sm leading-relaxed max-w-xs">
            {description}
          </p>
        </div>
      </div>

      <div className="flex items-center space-x-2 text-xs font-semibold uppercase tracking-wider text-primary group-hover:text-accent pt-6 transition-colors">
        <span>Explore Service</span>
        <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </div>
    </Link>
  );
}
