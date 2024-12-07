'use server'

import { prisma } from '@/lib/prisma'
import { ActionResponse, GymProgramResult } from '@/types'
import { createErrorResponse, createSuccessResponse } from '@/utils'

// ジムプログラムの取得
export const getGymProgram = async (
  gymId: string,
  programId: string,
  week?: string
): Promise<ActionResponse<GymProgramResult>> => {
  try {
    const gymProgram = await prisma.gymProgram.findFirst({
      where: {
        gymId,
        programId,
        program: {
          isPublished: true,
          // Tips: 条件にマッチする曜日のプログラムがある場合はクエリを発行して、ない場合は空オブジェクトを返す
          ...(week ? { schedules: { some: { weekday: Number(week) } } } : {}),
        },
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

    if (!gymProgram) {
      return createErrorResponse('該当するプログラムはありません', 404)
    }

    return createSuccessResponse(gymProgram)
  } catch (error) {
    console.error('[ERROR] getGymProgram >>>', error)
    return createErrorResponse('エラーが発生しました。時間をおいて再度お試しください', 500)
  }
}
