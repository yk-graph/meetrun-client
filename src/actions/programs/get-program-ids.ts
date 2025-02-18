'use server'

import { prisma } from '@/lib/prisma'

export const getProgramIds = async (): Promise<{ id: string }[] | null> => {
  try {
    const programIds = await prisma.program.findMany({
      select: {
        id: true,
      },
    })

    return programIds
  } catch {
    return null
  }
}
