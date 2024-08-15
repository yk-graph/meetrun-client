'use server'

import { prisma } from '@/lib/prisma'

export const getContentById = async (id: string) => {
  try {
    const contents = await prisma.content.findUnique({
      where: {
        id,
      },
      include: {
        dates: true,
        entries: true,
        timeTables: true,
        creator: {
          select: {
            user: true,
          },
        },
      },
    })

    return contents
  } catch {
    return null
  }
}
