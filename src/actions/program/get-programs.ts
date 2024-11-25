'use server'

import { prisma } from '@/lib/prisma'
import { GetProgramsResult } from '@/types'

export const getProgramsAsRegular = async (): Promise<GetProgramsResult> => {
  try {
    const programs = await prisma.program.findMany({
      where: {
        type: 'REGULAR',
      },
    })

    return {
      success: true,
      data: programs,
    }
  } catch (error) {
    console.error('[ERROR] getProgramsAsRegular >>>', error)
    return {
      success: false,
      data: [],
    }
  }
}
