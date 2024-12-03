'use server'

import { prisma } from '@/lib/prisma'
import { ActionResponse } from '@/types'
import { EventResult } from '@/types/event'
import { createErrorResponse, createSuccessResponse } from '@/utils'

// ジムに紐づくスポットプログラムとイベント情報の取得
export const getEventsByGymId = async (gymId: string): Promise<ActionResponse<EventResult[]>> => {
  try {
    const programIds = await prisma.gymProgram.findMany({
      where: {
        gymId,
      },
      select: {
        programId: true,
      },
    })

    if (programIds.length === 0) {
      return createErrorResponse('該当するプログラムはありません', 404)
    }

    const events = await prisma.event.findMany({
      where: {
        gymId,
        programId: {
          in: programIds.map((program) => program.programId),
        },
      },
      include: {
        gymProgram: {
          include: {
            program: true,
          },
        },
      },
    })

    if (events.length === 0) {
      return createErrorResponse('該当するイベントはありません', 404)
    }

    return createSuccessResponse(events)
  } catch (error) {
    console.error('[ERROR] getEventsByGymId >>>', error)
    return createErrorResponse('エラーが発生しました。時間をおいて再度お試しください', 500)
  }
}
