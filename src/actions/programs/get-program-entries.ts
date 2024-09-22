'use server'

import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { FetchProgramEntryType } from '@/types'

export const getProgramEntries = async (): Promise<FetchProgramEntryType[] | null> => {
  const session = await auth()

  if (!session) {
    return null
  }

  try {
    const programEntries = await prisma.programEntry.findMany({
      where: {
        userId: session.user.id,
      },
      include: {
        program: true,
        user: true,
      },
    })

    // programEntriesのstartDateをascでなれべる | startDateがnullの場合は一番上に表示
    programEntries.sort((a, b) => {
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

    return programEntries
  } catch {
    return null
  }
}
