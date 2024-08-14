'use server'

import { prisma } from '@/lib/prisma'

export const getProgramById = async (id: string) => {
  try {
    const programs = await prisma.program.findUnique({
      where: {
        id,
      },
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
