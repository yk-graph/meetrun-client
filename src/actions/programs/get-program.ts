'use server'

import { prisma } from '@/lib/prisma'
import { ActionResponse, GymProgramResult } from '@/types'
import { createErrorResponse, createSuccessResponse } from '@/utils'

export const getProgram = async (programId: string): Promise<ActionResponse<GymProgramResult>> => {
  try {
    const program = await prisma.gymProgram.findFirst({
      where: {
        programId,
      },
      include: {
        program: {
          include: {
            creator: true,
            schedules: true,
            notes: true,
          },
        },
        gym: true,
      },
    })

    if (!program) {
      return createErrorResponse('該当するプログラムはありません', 404)
    }

    return createSuccessResponse(program)
  } catch (error) {
    console.error('[ERROR] getProgram >>>', error)
    return createErrorResponse('エラーが発生しました。時間をおいて再度お試しください', 500)
  }
}
