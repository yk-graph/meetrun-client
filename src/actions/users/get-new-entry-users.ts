'use server'

import { prisma } from '@/lib/prisma'

export const getNewEntryUsers = async () => {
  try {
    const user = await prisma.user.findMany({
      take: 16,
      orderBy: {
        createdAt: 'desc',
      },
      include: {
        jobs: true,
        activeAreas: true,
      },
    })

    return user
  } catch {
    return null
  }
}
