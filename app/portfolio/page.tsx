"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, TrendingUp, Users, DollarSign, Award, ChevronRight, BarChart2 } from "lucide-react";
import CTA from "@/components/CTA";

// Static metrics dataset for Udaya Marketing works
const clientPerformanceData = {
  summary: {
    totalSpend: "₹7,35,000",
    totalRevenue: "₹1,22,15,000",
    averageRoas: "16.6X",
    totalLeads: "12,130",
    activePlatforms: "13"
  },
  monthlyTrend: [
    { month: "Jan", spend: 420000, revenue: 7110000, roas: 16.9 },
    { month: "Feb", spend: 510000, revenue: 8730000, roas: 17.1 },
    { month: "Mar", spend: 590000, revenue: 10240000, roas: 17.3 },
    { month: "Apr", spend: 640000, revenue: 11180000, roas: 17.4 },
    { month: "May", spend: 710000, revenue: 11850000, roas: 16.7 },
    { month: "Jun", spend: 735000, revenue: 12215000, roas: 16.6 }
  ],
  digitalMarketing: [
    { name: "Om Sritara", handle: "@omsritara", followers: "168K", posts: 2756, monthlyLeads: "1,240", spend: "₹1,80,000", revenue: "₹26,30,000", roas: "14.6X" },
    { name: "Brilliant Memory Computers", handle: "@brilliant_memory_computers", followers: "85.2K", posts: 520, monthlyLeads: "3,820", spend: "₹1,40,000", revenue: "₹44,40,000", roas: "31.7X" },
    { name: "FTDS Hardware", handle: "@ftds_hardware", followers: "6,862", posts: 1020, monthlyLeads: "2,450", spend: "₹90,000", revenue: "₹18,20,000", roas: "20.2X" },
    { name: "TN Computers", handle: "@tn__computers", followers: "15.1K", posts: 949, monthlyLeads: "1,180", spend: "₹1,20,000", revenue: "₹24,80,000", roas: "20.7X" },
    { name: "FT Digital Computer", handle: "@ft_digital_computer", followers: "7,886", posts: 976, monthlyLeads: "950", spend: "₹15,000", revenue: "₹2,40,000", roas: "16.0X" },
    { name: "IT Fixer @ 199", handle: "@it.fixerat_199", followers: "4,015", posts: 71, monthlyLeads: "1,560", spend: "₹95,000", revenue: "₹3,10,000", roas: "3.3X" },
    { name: "IT Fixer", handle: "@it__fixer", followers: "807", posts: 87, monthlyLeads: "280", spend: "₹35,000", revenue: "₹1,05,000", roas: "3.0X" },
    { name: "FT Digital Solutions", handle: "@ftdigitalsolutions", followers: "15.0K", posts: 140, monthlyLeads: "650", spend: "₹60,000", revenue: "₹1,90,000", roas: "3.2X" }
  ],
  software: [
    { name: "Sport-IMS", url: "sport-ims.in", type: "Event Management SaaS", activeUsers: "18,400+", uptime: "99.98%", responseTime: "88ms", drivenRevenue: "₹3,400,000" },
    { name: "TNSSCA", url: "tnssca.org", type: "Official Sports Dashboard", activeUsers: "4,200+", uptime: "99.95%", responseTime: "112ms", drivenRevenue: "N/A (Association)" },
    { name: "Justvy Global", url: "justvy.com", type: "Cloud Scaleup Portal", activeUsers: "12,500+", uptime: "99.99%", responseTime: "92ms", drivenRevenue: "₹2,100,000" },
    { name: "Skorpion India", url: "skorpion.in", type: "Food Delivery Platform", activeUsers: "32,000+", uptime: "100.0%", responseTime: "145ms", drivenRevenue: "₹4,850,000" },
    { name: "Wencuts", url: "wencuts.com", type: "EdTech Academy", activeUsers: "9,600+", uptime: "99.97%", responseTime: "98ms", drivenRevenue: "₹1,800,000" }
  ]
};

const InstagramIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

export default function PortfolioStatsPage() {
  const [hoveredPoint, setHoveredPoint] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState<"marketing" | "software">("marketing");

  // Chart configuration constants for dynamic SVG graph
  const chartHeight = 240;
  const chartWidth = 720;
  const padding = 45;

  const dataPoints = clientPerformanceData.monthlyTrend;
  const maxVal = 13000000; // 1.3C Max for Scaling

  // Compute SVG Coordinates
  const getCoordinates = (index: number, val: number) => {
    const x = padding + (index * (chartWidth - padding * 2)) / (dataPoints.length - 1);
    const y = chartHeight - padding - (val * (chartHeight - padding * 2)) / maxVal;
    return { x, y };
  };

  // Construct Path Strings
  const spendPath = dataPoints
    .map((d, i) => {
      const { x, y } = getCoordinates(i, d.spend);
      return `${i === 0 ? "M" : "L"} ${x} ${y}`;
    })
    .join(" ");

  const revenuePath = dataPoints
    .map((d, i) => {
      const { x, y } = getCoordinates(i, d.revenue);
      return `${i === 0 ? "M" : "L"} ${x} ${y}`;
    })
    .join(" ");

  return (
    <div className="space-y-24 md:space-y-32 pb-0">
      {/* Visible Breadcrumbs */}
      <nav className="max-w-7xl mx-auto px-6 pt-6" aria-label="Breadcrumb">
        <ol className="flex items-center space-x-2 text-xs font-mono uppercase tracking-wider text-gray-400">
          <li>
            <Link href="/" className="hover:text-accent transition-colors">
              Home
            </Link>
          </li>
          <li className="flex items-center space-x-2">
            <ChevronRight className="w-3 h-3 text-gray-300" />
            <span>Portfolio</span>
          </li>
          <li className="flex items-center space-x-2">
            <ChevronRight className="w-3 h-3 text-gray-300" />
            <span className="text-gray-600 font-semibold">Client Performance Ledger</span>
          </li>
        </ol>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="space-y-8 max-w-4xl">
          <span className="text-xs uppercase tracking-widest font-extrabold text-accent bg-accent/5 px-3 py-1.5 rounded-none inline-block">
            PERFORMANCE LEDGER
          </span>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold uppercase tracking-tight leading-[0.95] text-primary">
            Client Growth <br />
            & Campaign <span className="text-accent">Stats.</span>
          </h1>
          <p className="text-muted text-lg md:text-xl font-light leading-relaxed max-w-3xl pt-2">
            A transparent ledger of the cumulative ad spend, driven revenue, social audience scale, and system statistics across the Udaya Marketing client ecosystem.
          </p>
        </div>
      </section>

      {/* Key Metric Counters */}
      <section className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <div className="bg-white border border-gray-150 p-8 space-y-4">
          <div className="flex items-center justify-between text-muted">
            <span className="text-xs uppercase font-mono tracking-wider font-semibold">Total Ad Spend</span>
            <DollarSign className="w-4 h-4 text-accent" />
          </div>
          <div className="text-3xl font-bold uppercase tracking-tight text-primary">
            {clientPerformanceData.summary.totalSpend}
          </div>
          <p className="text-[10px] text-gray-400 font-mono">CUMULATIVE MANAGED BUDGETS</p>
        </div>

        <div className="bg-white border border-gray-150 p-8 space-y-4">
          <div className="flex items-center justify-between text-muted">
            <span className="text-xs uppercase font-mono tracking-wider font-semibold">Client Sales Driven</span>
            <TrendingUp className="w-4 h-4 text-accent" />
          </div>
          <div className="text-3xl font-bold uppercase tracking-tight text-primary">
            {clientPerformanceData.summary.totalRevenue}
          </div>
          <p className="text-[10px] text-gray-400 font-mono">TRACKED CAMPAIGN REVENUE</p>
        </div>

        <div className="bg-white border border-gray-150 p-8 space-y-4">
          <div className="flex items-center justify-between text-muted">
            <span className="text-xs uppercase font-mono tracking-wider font-semibold">Average ROAS</span>
            <Award className="w-4 h-4 text-accent" />
          </div>
          <div className="text-3xl font-bold uppercase tracking-tight text-primary">
            {clientPerformanceData.summary.averageRoas}
          </div>
          <p className="text-[10px] text-gray-400 font-mono">CAMPAIGN RETURN MULTIPLIER</p>
        </div>

        <div className="bg-white border border-gray-150 p-8 space-y-4">
          <div className="flex items-center justify-between text-muted">
            <span className="text-xs uppercase font-mono tracking-wider font-semibold">Total Leads / Conversions</span>
            <Users className="w-4 h-4 text-accent" />
          </div>
          <div className="text-3xl font-bold uppercase tracking-tight text-primary">
            {clientPerformanceData.summary.totalLeads}
          </div>
          <p className="text-[10px] text-gray-400 font-mono">QUALIFIED ACQUISITION LEADS</p>
        </div>
      </section>

      {/* Interactive Custom SVG Line Chart Section */}
      <section className="max-w-7xl mx-auto px-6 space-y-8">
        <div className="bg-white border border-gray-150 p-8 md:p-12 space-y-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="text-[10px] uppercase font-mono tracking-widest text-accent font-bold">GROWTH CHART</span>
              <h3 className="text-lg font-bold uppercase tracking-tight text-primary">
                Ad Spend vs. Driven Client Revenue (Q1-Q2 Cumulative Trend)
              </h3>
            </div>
            {/* Chart Legend Indicators */}
            <div className="flex items-center space-x-6 text-xs font-mono font-medium">
              <div className="flex items-center space-x-2">
                <span className="w-3 h-0.5 bg-accent inline-block"></span>
                <span>Tracked Client Revenue</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="w-3 h-0.5 bg-gray-400 inline-block"></span>
                <span>Managed Ad Budget</span>
              </div>
            </div>
          </div>

          {/* Graph Display Canvas */}
          <div className="relative w-full overflow-x-auto pt-4">
            <div className="min-w-[720px] h-[240px] relative">
              <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} className="w-full h-full">
                {/* Horizontal Guide Lines */}
                {[0, 1, 2, 3].map((g) => {
                  const yVal = padding + (g * (chartHeight - padding * 2)) / 3;
                  return (
                    <line
                      key={g}
                      x1={padding}
                      y1={yVal}
                      x2={chartWidth - padding}
                      y2={yVal}
                      stroke="#e5e7eb"
                      strokeDasharray="4 4"
                      strokeWidth="1"
                    />
                  );
                })}

                {/* Managed Ad Spend Line */}
                <path d={spendPath} fill="none" stroke="#9ca3af" strokeWidth="2.5" strokeLinecap="round" />

                {/* Tracked Client Revenue Line */}
                <path d={revenuePath} fill="none" stroke="#E47320" strokeWidth="3" strokeLinecap="round" />

                {/* Dynamic Data Points Hover Triggers */}
                {dataPoints.map((d, i) => {
                  const pSpend = getCoordinates(i, d.spend);
                  const pRevenue = getCoordinates(i, d.revenue);
                  return (
                    <g key={i} className="cursor-pointer">
                      {/* Vertical highlight line on hover */}
                      {hoveredPoint === i && (
                        <line
                          x1={pSpend.x}
                          y1={padding}
                          x2={pSpend.x}
                          y2={chartHeight - padding}
                          stroke="#e5e7eb"
                          strokeWidth="1.5"
                        />
                      )}

                      {/* Spend Node */}
                      <circle
                        cx={pSpend.x}
                        cy={pSpend.y}
                        r={hoveredPoint === i ? 6 : 4}
                        fill="#ffffff"
                        stroke="#9ca3af"
                        strokeWidth="2.5"
                        onMouseEnter={() => setHoveredPoint(i)}
                        onMouseLeave={() => setHoveredPoint(null)}
                      />

                      {/* Revenue Node */}
                      <circle
                        cx={pRevenue.x}
                        cy={pRevenue.y}
                        r={hoveredPoint === i ? 7 : 5}
                        fill="#ffffff"
                        stroke="#E47320"
                        strokeWidth="3"
                        onMouseEnter={() => setHoveredPoint(i)}
                        onMouseLeave={() => setHoveredPoint(null)}
                      />

                      {/* X Axis Labels */}
                      <text
                        x={pSpend.x}
                        y={chartHeight - 12}
                        textAnchor="middle"
                        fill="#9ca3af"
                        className="text-[10px] font-mono uppercase font-bold"
                      >
                        {d.month}
                      </text>
                    </g>
                  );
                })}
              </svg>

              {/* Dynamic Interactive Tooltip */}
              {hoveredPoint !== null && (
                <div
                  className="absolute bg-primary text-white border border-gray-800 p-4 space-y-1.5 shadow-xl text-xs font-mono pointer-events-none"
                  style={{
                    left: `${Math.min(
                      getCoordinates(hoveredPoint, dataPoints[hoveredPoint].revenue).x + 15,
                      chartWidth - 200
                    )}px`,
                    top: "30px"
                  }}
                >
                  <p className="font-extrabold text-accent border-b border-gray-800 pb-1 uppercase tracking-wider">
                    {dataPoints[hoveredPoint].month} Campaign Performance
                  </p>
                  <p>Ad Spend: <span className="font-semibold">₹{dataPoints[hoveredPoint].spend.toLocaleString("en-IN")}</span></p>
                  <p>Revenue: <span className="font-semibold">₹{dataPoints[hoveredPoint].revenue.toLocaleString("en-IN")}</span></p>
                  <p>Monthly ROAS: <span className="font-semibold text-accent">{dataPoints[hoveredPoint].roas}X</span></p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Directory Tables of All Works */}
      <section className="max-w-7xl mx-auto px-6 space-y-12">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-gray-200 pb-6 gap-4">
          <h2 className="text-2xl md:text-3xl font-bold uppercase tracking-tight text-primary">
            Client Campaign Ledger directory
          </h2>

          {/* Toggle Tabs */}
          <div className="flex items-center space-x-2 bg-gray-50 border border-gray-150 p-1.5 w-fit">
            <button
              onClick={() => setActiveTab("marketing")}
              className={`px-4 py-2 text-xs uppercase font-mono tracking-wider font-semibold transition-colors ${activeTab === "marketing"
                  ? "bg-primary text-white"
                  : "bg-transparent text-gray-500 hover:text-primary"
                }`}
            >
              Digital Marketing
            </button>
            <button
              onClick={() => setActiveTab("software")}
              className={`px-4 py-2 text-xs uppercase font-mono tracking-wider font-semibold transition-colors ${activeTab === "software"
                  ? "bg-primary text-white"
                  : "bg-transparent text-gray-500 hover:text-primary"
                }`}
            >
              Software & Platforms
            </button>
          </div>
        </div>

        {/* Marketing Table */}
        {activeTab === "marketing" ? (
          <div className="w-full overflow-x-auto border border-gray-150 bg-white">
            <table className="w-full text-left border-collapse text-xs font-mono">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-150 text-gray-400 uppercase tracking-widest font-bold text-[10px]">
                  <th className="py-4 px-6">Client Name</th>
                  <th className="py-4 px-6">Instagram Handle</th>
                  <th className="py-4 px-6">Followers</th>
                  <th className="py-4 px-6">Total Posts</th>
                  <th className="py-4 px-6">Monthly Leads Driven</th>
                  <th className="py-4 px-6">Monthly Ad Spent (Avg.)</th>
                  <th className="py-4 px-6">Monthly Revenue (Avg.)</th>
                  <th className="py-4 px-6 text-right">ROAS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {clientPerformanceData.digitalMarketing.map((item) => (
                  <tr key={item.name} className="hover:bg-gray-50/50 transition-colors">
                    <td className="py-4 px-6 font-semibold text-primary uppercase">{item.name}</td>
                    <td className="py-4 px-6">
                      <a
                        href={`https://instagram.com/${item.handle.replace("@", "")}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center space-x-1 text-accent hover:underline"
                      >
                        <InstagramIcon className="w-3.5 h-3.5" />
                        <span>{item.handle}</span>
                      </a>
                    </td>
                    <td className="py-4 px-6 font-bold text-gray-600">{item.followers}</td>
                    <td className="py-4 px-6 text-gray-500">{item.posts}</td>
                    <td className="py-4 px-6 font-semibold text-gray-600">{item.monthlyLeads} / mo</td>
                    <td className="py-4 px-6 text-gray-500">{item.spend}</td>
                    <td className="py-4 px-6 font-semibold text-primary">{item.revenue}</td>
                    <td className="py-4 px-6 text-right font-extrabold text-accent">{item.roas}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          /* Software Table */
          <div className="w-full overflow-x-auto border border-gray-150 bg-white">
            <table className="w-full text-left border-collapse text-xs font-mono">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-150 text-gray-400 uppercase tracking-widest font-bold text-[10px]">
                  <th className="py-4 px-6">Platform / App</th>
                  <th className="py-4 px-6">Domain / URL</th>
                  <th className="py-4 px-6">Category Type</th>
                  <th className="py-4 px-6">Monthly Active Users</th>
                  <th className="py-4 px-6">API Health</th>
                  <th className="py-4 px-6">Avg. Response</th>
                  <th className="py-4 px-6 text-right">Revenue Generated</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {clientPerformanceData.software.map((item) => (
                  <tr key={item.name} className="hover:bg-gray-50/50 transition-colors">
                    <td className="py-4 px-6 font-semibold text-primary uppercase">{item.name}</td>
                    <td className="py-4 px-6">
                      <a
                        href={`https://${item.url}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center space-x-1 text-accent hover:underline"
                      >
                        <span>{item.url}</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </a>
                    </td>
                    <td className="py-4 px-6 text-gray-500">{item.type}</td>
                    <td className="py-4 px-6 font-bold text-gray-600">{item.activeUsers}</td>
                    <td className="py-4 px-6">
                      <span className="inline-flex items-center space-x-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                        <span className="font-semibold text-emerald-600">{item.uptime}</span>
                      </span>
                    </td>
                    <td className="py-4 px-6 text-gray-500">{item.responseTime}</td>
                    <td className="py-4 px-6 text-right font-extrabold text-accent">{item.drivenRevenue}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* CTA Section */}
      <CTA
        heading="WANT RESULTS LIKE THESE?"
        subheading="Request a digital marketing strategy audit. We analyze your market and build high-ROAS campaign structures."
        buttonText="Book a Free Consultation"
      />
    </div>
  );
}
