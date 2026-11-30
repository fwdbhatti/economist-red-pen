/** @type {import('next').NextConfig} */
const nextConfig = {
  // Served at febhatti.com/red-pen via a multi-zone rewrite from the febhatti repo.
  basePath: "/red-pen",
  async redirects() {
    // Old links keep working. Only the app's own pages redirect.
    return ["", "/desk", "/prompts"].map((page) => ({
      source: `/economist${page}`,
      destination: `/red-pen${page}`,
      basePath: false,
      permanent: false,
    }));
  },
};

module.exports = nextConfig;
