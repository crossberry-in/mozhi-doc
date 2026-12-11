/** @type {import('next').NextConfig} */
const isGitHubPages = process.env.GITHUB_PAGES === 'true';

const config = {
  output: 'export',
  trailingSlash: true,
  basePath: isGitHubPages ? '/mozhi-doc' : '',
  images: { unoptimized: true },
  allowedDevOrigins: ['*.e2b.app'],
};

export default config;
