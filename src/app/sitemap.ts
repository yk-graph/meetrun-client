import { MetadataRoute } from 'next'

import { getGymIds, getProgramIds, getContentIds, getUsertIds } from '@/actions'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const defaultPages: MetadataRoute.Sitemap = [
    { url: process.env.NEXT_PUBLIC_DOMAIN_URL! },
    { url: `${process.env.NEXT_PUBLIC_DOMAIN_URL!}/gyms` },
    { url: `${process.env.NEXT_PUBLIC_DOMAIN_URL!}/programs` },
    { url: `${process.env.NEXT_PUBLIC_DOMAIN_URL!}/contents` },
    { url: `${process.env.NEXT_PUBLIC_DOMAIN_URL!}/users` },
    { url: `${process.env.NEXT_PUBLIC_DOMAIN_URL!}/company` },
    { url: `${process.env.NEXT_PUBLIC_DOMAIN_URL!}/policy` },
    { url: `${process.env.NEXT_PUBLIC_DOMAIN_URL!}/terms` },
  ]

  const gymIds = await getGymIds()
  const programIds = await getProgramIds()
  const contentIds = await getContentIds()
  const userIds = await getUsertIds()

  const gymPages: MetadataRoute.Sitemap = gymIds
    ? gymIds.map(({ id }) => ({
        url: `${process.env.NEXT_PUBLIC_DOMAIN_URL!}/gyms/${id}`,
        lastModified: new Date(),
      }))
    : []

  const programPages: MetadataRoute.Sitemap = programIds
    ? programIds.map(({ id }) => ({
        url: `${process.env.NEXT_PUBLIC_DOMAIN_URL!}/programs/${id}`,
        lastModified: new Date(),
      }))
    : []

  const contentPages: MetadataRoute.Sitemap = contentIds
    ? contentIds.map(({ id }) => ({
        url: `${process.env.NEXT_PUBLIC_DOMAIN_URL!}/contents/${id}`,
        lastModified: new Date(),
      }))
    : []

  const userPages: MetadataRoute.Sitemap = userIds
    ? userIds.map(({ id }) => ({
        url: `${process.env.NEXT_PUBLIC_DOMAIN_URL!}/users/${id}`,
        lastModified: new Date(),
      }))
    : []

  return [...defaultPages, ...gymPages, ...programPages, ...contentPages, ...userPages]
}
