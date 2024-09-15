'use server'

import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { FetchGymEntryType } from '@/types'

export const getGymEntries = async (): Promise<FetchGymEntryType[] | null> => {
  const session = await auth()

  if (!session) {
    return null
  }

  try {
    const gymEntries = await prisma.gymEntry.findMany({
      where: {
        userId: session.user.id,
      },
      include: {
        gym: true,
      },
    })
    console.log('gymEntries', gymEntries)

    // gymEntriesのstartDateをascでなれべる | startDateがnullの場合は一番上に表示
    gymEntries.sort((a, b) => {
      if (a.startDate && b.startDate) {
        return a.startDate.getTime() - b.startDate.getTime()
      } else if (a.startDate) {
        return 1
      } else if (b.startDate) {
        return -1
      } else {
        return 0
      }
    })

    return gymEntries
  } catch {
    return null
  }
}
