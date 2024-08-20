'use server'

import { prisma } from '@/lib/prisma'

export const getProgramById = async (id: string) => {
  try {
    const programs = await prisma.program.findUnique({
      where: {
        id,
      },
      include: {
        supervisor: {
          select: {
            programId: true,
            user: true,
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
