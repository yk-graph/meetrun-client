'use server'

import { prisma } from '@/lib/prisma'
import { FetchProgramType } from '@/types'

export const getProgramById = async (id: string): Promise<FetchProgramType | null> => {
  try {
    const program = await prisma.program.findUnique({
      where: {
        id,
      },
      include: {
        entries: {
          include: {
            user: true,
          },
        },
        timeTables: true,
        infos: true,
        notes: true,
        creator: true,
      },
    })

    return program
  } catch {
    return null
  }
}
