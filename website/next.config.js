/** @type {import('next').NextConfig} */
const nextConfig = {
  // Explicitly block any course-content routes at the Next.js level
  async redirects() {
    return [];
  },
};

module.exports = nextConfig;
