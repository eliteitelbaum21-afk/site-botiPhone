import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  output: "standalone",
  async redirects() {
    return [
      // www.botiphone.com → botiphone.com (one canonical host for Google)
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.botiphone.com" }],
        destination: "https://botiphone.com/:path*",
        permanent: true,
      },
      { source: "/pbx", destination: "/cloud-pbx", permanent: true },
      { source: "/blog/automatic-call-summaries", destination: "/call-summaries", permanent: true },
      { source: "/pricing", destination: "/contact", permanent: true },
      { source: "/api-integrations", destination: "/cloud-pbx#api", permanent: true },
      // the IVR-vs-bot article lives on the older URL (cannibalization fix); keep the planned slug working
      { source: "/blog/ivr-vs-voice-bot", destination: "/blog/phone-bot-for-business", permanent: true },
    ];
  },
};

export default nextConfig;
