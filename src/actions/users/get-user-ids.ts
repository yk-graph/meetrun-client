'use server'

import { prisma } from '@/lib/prisma'

export const getUsertIds = async (): Promise<{ id: string }[] | null> => {
  try {
    const userIds = await prisma.user.findMany({
      select: {
        id: true,
      },
    })

    return userIds
  } catch {
    return null
  }
}
