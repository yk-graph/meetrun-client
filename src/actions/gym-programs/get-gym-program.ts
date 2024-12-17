'use server'

import { prisma } from '@/lib/prisma'
import { ActionResponse, GymProgramResult } from '@/types'
import { createErrorResponse, createSuccessResponse } from '@/utils'

// ジムプログラムの取得
export const getGymProgram = async (gymId: string, programId: string): Promise<ActionResponse<GymProgramResult>> => {
  try {
    const gymProgram = await prisma.gymProgram.findFirst({
      where: {
        gymId,
        programId,
      },
      include: {
        program: {
          include: {
            creator: true,
            notes: true,
          },
        },
        gym: true,
        events: {
          orderBy: {
            startAt: 'asc',
          },
        },
      },
    })

    if (!gymProgram) {
      return createErrorResponse('該当するプログラムはありません', 404)
    }

    return createSuccessResponse(gymProgram)
  } catch (error) {
    console.error('[ERROR] getGymProgram >>>', error)
    return createErrorResponse('エラーが発生しました。時間をおいて再度お試しください', 500)
  }
}
