import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://orbytx.com'

  // Main page - single page application with sections
  const mainPage = {
    url: baseUrl,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 1,
  }

  // Section anchors for SEO (even though they're on the same page)
  const sectionAnchors = [
    { path: '#home', priority: 1.0 },
    { path: '#founder', priority: 0.9 },
    { path: '#about-tech', priority: 0.8 },
    { path: '#services', priority: 0.9 },
    { path: '#journey', priority: 0.7 },
    { path: '#features', priority: 0.7 },
    { path: '#execution', priority: 0.8 },
  ]

  const sectionUrls = sectionAnchors.map((section) => ({
    url: `${baseUrl}${section.path}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: section.priority,
  }))

  // External article links (for reference)
  const externalReferences = [
    {
      url: 'https://theblast.com/277531/crypto-andres-meneses-binance-anniversary-paris-hilton-influencer/',
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.3,
    },
    {
      url: 'https://www.arabianbusiness.com/powerlists/the-new-crypto-leaders-of-2024',
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.3,
    }
  ]

  return [
    mainPage,
    ...sectionUrls,
    ...externalReferences,
  ]
} 