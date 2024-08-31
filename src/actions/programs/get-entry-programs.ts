'use server'

import { Program } from '@prisma/client'

import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export const getEntryPrograms = async (): Promise<Program[] | null> => {
  const session = await auth()

  if (!session) {
    return null
  }

  try {
    const programs = await prisma.program.findMany({
      where: {
        entries: {
          some: {
            userId: session.user.id,
          },
        },
      },
      orderBy: {
        startDate: 'asc',
      },
    })

    return programs
  } catch {
    return null
  }
}
