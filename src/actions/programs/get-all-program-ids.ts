'use server'

import { Program } from '@prisma/client'

import { prisma } from '@/lib/prisma'

export const getAllProgramIds = async (): Promise<Pick<Program, 'id'>[] | null> => {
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
