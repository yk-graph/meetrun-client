'use server'

import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { CurrentUserType } from '@/types'

export const getGymEntryUsers = async (gymId: string): Promise<CurrentUserType[] | null> => {
  const session = await auth()

  if (!session) {
    return null
  }

  try {
    const gymEntries = await prisma.gymEntry.findMany({
      where: {
        gymId,
        status: 'APPROVED',
      },
      select: {
        user: {
          include: {
            jobs: true,
            activeAreas: true,
          },
        },
      },
    })

    const gymEntryUsers = gymEntries.map((entry) => entry.user)

    return gymEntryUsers
  } catch {
    return null
  }
}
