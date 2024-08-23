'use server'

import { prisma } from '@/lib/prisma'
import { FetchProgram } from '@/types'

export const getProgramById = async (id: string): Promise<FetchProgram | null> => {
  try {
    const program = await prisma.program.findUnique({
      where: {
        id,
      },
      include: {
        areas: true,
        tags: true,
        user: true,
      },
    })

    return program
  } catch {
    return null
  }
}
