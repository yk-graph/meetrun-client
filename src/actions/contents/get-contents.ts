'use server'

import { prisma } from '@/lib/prisma'

export const getContents = async (take = 10, skip = 0) => {
  try {
    const contents = await prisma.content.findMany({
      take,
      skip,
      include: {
        creator: {
          select: {
            contentId: true,
            user: {
              select: {
                name: true,
                avatarUrl: true,
              },
            },
          },
        },
      },
    })

    return contents
  } catch {
    return null
  }
}
