'use server'

import { prisma } from '@/lib/prisma'

export const getGymIds = async (): Promise<{ id: string }[] | null> => {
  try {
    const gymIds = await prisma.gym.findMany({
      select: {
        id: true,
      },
    })

    return gymIds
  } catch {
    return null
  }
}
