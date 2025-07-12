import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: [
          '/_next/',
          '/api/',
          '*.json',
          '*.xml',
          '/404',
          '/500',
        ],
      },
      {
        userAgent: 'GPTBot',
        allow: '/',
        disallow: [
          '/_next/',
          '/api/',
        ],
      },
      {
        userAgent: 'Google-Extended',
        allow: '/',
        disallow: [
          '/_next/',
          '/api/',
        ],
      },
      {
        userAgent: 'CCBot',
        allow: '/',
        disallow: [
          '/_next/',
          '/api/',
        ],
      },
      {
        userAgent: 'anthropic-ai',
        allow: '/',
        disallow: [
          '/_next/',
          '/api/',
        ],
      },
      {
        userAgent: 'OpenAI-SearchBot',
        allow: '/',
        disallow: [
          '/_next/',
          '/api/',
        ],
      }
    ],
    sitemap: 'https://orbytx.com/sitemap.xml',
    host: 'https://orbytx.com',
  }
} 