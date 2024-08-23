'use server'

import { prisma } from '@/lib/prisma'
import { FetchProgram } from '@/types'

export const getPrograms = async (): Promise<FetchProgram[] | null> => {
  try {
    const programs = await prisma.program.findMany({
      include: {
        areas: true,
        tags: true,
        user: true,
      },
    })

    return programs
  } catch {
    return null
  }
}
