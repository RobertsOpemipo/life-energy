import type { NextConfig } from 'next';

// All photos live in src/assets/photos and are imported statically, so Next.js
// resizes them, serves modern formats and adds blur placeholders. No remote hosts needed.
const nextConfig: NextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
  },
};

export default nextConfig;
