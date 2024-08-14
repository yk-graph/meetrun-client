'use server'

import { prisma } from '@/lib/prisma'

export const getPrograms = async (take = 10, skip = 0) => {
  try {
    const programs = await prisma.program.findMany({
      take,
      skip,
      include: {
        supervisors: {
          select: {
            programId: true,
            user: {
              select: {
                name: true,
                avatarUrl: true,
              },
            },
          },
        },
        category: true,
      },
    })

    return programs
  } catch {
    return null
  }
}
