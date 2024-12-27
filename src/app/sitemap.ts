import { MetadataRoute } from 'next'

import { getAllGymIds, getAllGymProgramIds, getAllEventIds, getAllUserIds } from '@/actions'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const defaultPages: MetadataRoute.Sitemap = [
    { url: process.env.NEXT_PUBLIC_DOMAIN_URL! },
    { url: `${process.env.NEXT_PUBLIC_DOMAIN_URL!}/gyms` },
    { url: `${process.env.NEXT_PUBLIC_DOMAIN_URL!}/programs` },
    { url: `${process.env.NEXT_PUBLIC_DOMAIN_URL!}/events` },
    { url: `${process.env.NEXT_PUBLIC_DOMAIN_URL!}/users` },
    { url: `${process.env.NEXT_PUBLIC_DOMAIN_URL!}/company` },
    { url: `${process.env.NEXT_PUBLIC_DOMAIN_URL!}/policy` },
    { url: `${process.env.NEXT_PUBLIC_DOMAIN_URL!}/terms` },
  ]

  const gymIds = await getAllGymIds()
  const gymProgramIds = await getAllGymProgramIds()
  const eventIds = await getAllEventIds()
  const userIds = await getAllUserIds()

  const gymPages: MetadataRoute.Sitemap = gymIds
    ? gymIds.map(({ id }) => ({
        url: `${process.env.NEXT_PUBLIC_DOMAIN_URL!}/gyms/${id}`,
        lastModified: new Date(),
      }))
    : []

  const gymProgramPages: MetadataRoute.Sitemap = gymProgramIds
    ? gymProgramIds.map(({ gymId, programId }) => ({
        url: `${process.env.NEXT_PUBLIC_DOMAIN_URL!}/gyms/${programId}/${programId}`,
        lastModified: new Date(),
      }))
    : []

  const eventPages: MetadataRoute.Sitemap = eventIds
    ? eventIds.map(({ id }) => ({
        url: `${process.env.NEXT_PUBLIC_DOMAIN_URL!}/events/${id}`,
        lastModified: new Date(),
      }))
    : []

  const userPages: MetadataRoute.Sitemap = userIds
    ? userIds.map(({ id }) => ({
        url: `${process.env.NEXT_PUBLIC_DOMAIN_URL!}/users/${id}`,
        lastModified: new Date(),
      }))
    : []

  return [...defaultPages, ...gymPages, ...gymProgramPages, ...userPages]
}
