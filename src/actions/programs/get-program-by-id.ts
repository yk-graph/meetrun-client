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
        dates: true,
        entries: true,
        areas: true,
        timeTables: true,
        infos: true,
        notes: true,
        categories: true,
        user: true,
      },
    })

    return program
  } catch {
    return null
  }
}
