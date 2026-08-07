import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/services/digital-strategy",
        destination: "/services/digital-marketing",
        permanent: true
      },
      {
        source: "/services/social-media",
        destination: "/services/social-media-marketing",
        permanent: true
      },
      {
        source: "/services/website-design",
        destination: "/services/website-development",
        permanent: true
      },
      {
        source: "/services/web-design",
        destination: "/services/website-development",
        permanent: true
      },
      {
        source: "/services/landing-pages",
        destination: "/services/website-development",
        permanent: true
      },
      {
        source: "/services/marketing-analytics",
        destination: "/services/performance-marketing",
        permanent: true
      }
    ];
  }
};

export default nextConfig;
