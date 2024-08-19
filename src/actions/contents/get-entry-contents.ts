'use server'

import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export const getEntryContents = async (userId: string) => {
  const session = await auth()

  if (!session) {
    return null
  }

  try {
    const contents = await prisma.contentEntry.findMany({
      where: {
        userId,
      },
      include: {
        content: true,
        contentDate: true,
      },
      orderBy: {
        contentDate: {
          date: 'asc',
        },
      },
    })

    return contents
  } catch {
    return null
  }
}
