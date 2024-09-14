'use server'

import { prisma } from '@/lib/prisma'
import { FetchGymType } from '@/types'

export const getGymById = async (id: string): Promise<FetchGymType | null> => {
  try {
    const gym = await prisma.gym.findUnique({
      where: {
        id,
      },
      include: {
        entries: {
          include: {
            user: true,
          },
        },
      },
    })

    return gym
  } catch {
    return null
  }
}
