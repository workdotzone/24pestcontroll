import { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: '24 Pest Control',
    short_name: '24 Pest Control',
    description: 'Pest management for homes and businesses in Mumbai and nearby areas.',
    start_url: '/',
    display: 'standalone',
    background_color: '#f7f9f3',
    theme_color: '#063B00',
    icons: [
      {
        src: '/favicon.svg?v=2',
        sizes: 'any',
        type: 'image/svg+xml',
      },
    ],
  };
}