'use server'

import { prisma } from '@/lib/prisma'

export const getUserById = async (id: string) => {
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
