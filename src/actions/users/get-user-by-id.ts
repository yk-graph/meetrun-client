'use server'

import { prisma } from '@/lib/prisma'
import { FetchUserType } from '@/types'

export const getUserById = async (id: string): Promise<FetchUserType | null> => {
  try {
    const user = await prisma.user.findUnique({
      where: {
        id,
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
