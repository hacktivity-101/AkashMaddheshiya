const fs = require('fs');
const path = require('path');
const isProduction = process.env.NODE_ENV === 'production';
const heroVideoPresent = fs.existsSync(path.join(__dirname, 'public', 'akash-intro.mp4'));

const BASE_PATH = isProduction
  ? '/AkashMaddheshiya'
  : '';

const nextConfig = {
  basePath: BASE_PATH,

  output: 'export',

  trailingSlash: true,

  allowedDevOrigins: ['127.0.0.1'],

  devIndicators: false,

  images: {
    unoptimized: true,
  },

  env: {
    NEXT_PUBLIC_BASE_PATH: BASE_PATH,
    NEXT_PUBLIC_HERO_VIDEO: String(heroVideoPresent),
  },

};

module.exports = nextConfig;
