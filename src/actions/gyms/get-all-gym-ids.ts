'use server'

import { Gym } from '@prisma/client'

import { prisma } from '@/lib/prisma'

export const getAllGymIds = async (): Promise<Pick<Gym, 'id'>[] | null> => {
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
