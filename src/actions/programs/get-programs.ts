'use server'

import { prisma } from '@/lib/prisma'

interface OptionProps {
  take?: number
  skip?: number
}

export const getPrograms = async ({ take = 10, skip = 0 }: OptionProps) => {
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
