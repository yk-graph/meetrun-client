'use server'

import { prisma } from '@/lib/prisma'
import { utcToJst } from '@/utils'

export const getContentById = async (id: string) => {
  // const jaDate = new Date().getTime() + 9 * 60 * 60 * 1000
  console.log(utcToJst(new Date()))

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
