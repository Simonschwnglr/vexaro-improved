import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: 'https://vexaro.design', lastModified: new Date(), priority: 1 },
    { url: 'https://vexaro.design/impressum', lastModified: new Date(), priority: 0.3 },
    { url: 'https://vexaro.design/datenschutz', lastModified: new Date(), priority: 0.3 },
  ]
}
