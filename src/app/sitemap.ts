import { MetadataRoute } from 'next'

import { getAllGymIds } from '@/actions/gyms'
import { getAllProgramIds } from '@/actions/programs'
import { getAllUserIds } from '@/actions/users'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const defaultPages: MetadataRoute.Sitemap = [
    { url: process.env.NEXT_PUBLIC_DOMAIN_URL! },
    { url: `${process.env.NEXT_PUBLIC_DOMAIN_URL!}/gyms` },
    { url: `${process.env.NEXT_PUBLIC_DOMAIN_URL!}/programs` },
    { url: `${process.env.NEXT_PUBLIC_DOMAIN_URL!}/users` },
    { url: `${process.env.NEXT_PUBLIC_DOMAIN_URL!}/company` },
    { url: `${process.env.NEXT_PUBLIC_DOMAIN_URL!}/policy` },
    { url: `${process.env.NEXT_PUBLIC_DOMAIN_URL!}/terms` },
  ]

  const gymIds = await getAllGymIds()
  const programIds = await getAllProgramIds()
  const userIds = await getAllUserIds()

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

  const userPages: MetadataRoute.Sitemap = userIds
    ? userIds.map(({ id }) => ({
        url: `${process.env.NEXT_PUBLIC_DOMAIN_URL!}/users/${id}`,
        lastModified: new Date(),
      }))
    : []

  return [...defaultPages, ...gymPages, ...programPages, ...userPages]
}
