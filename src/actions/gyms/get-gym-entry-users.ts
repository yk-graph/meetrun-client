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

    // [Tips] オブジェクトの配列から重複を削除する方法 ex: https://qiita.com/allJokin/items/28cd023335641e8796c5
    const gymEntryUsers = Array.from(new Map(gymEntries.map((entry) => [entry.user.id, entry.user])).values())

    return gymEntryUsers
  } catch {
    return null
  }
}
