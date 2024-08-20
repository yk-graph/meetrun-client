'use server'

import { prisma } from '@/lib/prisma'
import { utcToJst } from '@/utils'

export const getContentById = async (id: string) => {
  try {
    const contents = await prisma.content.findUnique({
      where: {
        id,
      },
      include: {
        dates: {
          where: {
            limitDate: {
              gte: utcToJst(new Date()),
            },
          },
        },
        entries: true,
        timeTables: true,
        notes: true,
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
