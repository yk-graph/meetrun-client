'use server'

import { prisma } from '@/lib/prisma'

export const getContentIds = async (): Promise<{ id: string }[] | null> => {
  try {
    const contentIds = await prisma.content.findMany({
      select: {
        id: true,
      },
    })

    return contentIds
  } catch {
    return null
  }
}
