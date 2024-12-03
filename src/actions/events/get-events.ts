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

    if (!programIds.length) {
      return createErrorResponse('該当するプログラムはありません', 404)
    }

    const events = await prisma.event.findMany({
      where: {
        gymId,
        programId: {
          in: programIds.map((program) => program.programId), // Tips: 指定した配列の中に含まれる値のいずれかに一致するレコードを検索する方法 | programIdsという配列の中のprogramIdのいずれかに一致するprogramIdを持つEventを検索する
        },
      },
      include: {
        entries: {
          include: {
            user: true,
          },
        },
        gymProgram: {
          include: {
            program: true,
          },
        },
      },
    })

    if (!events.length) {
      return createErrorResponse('該当するイベントはありません', 404)
    }

    return createSuccessResponse(events)
  } catch (error) {
    console.error('[ERROR] getEventsByGymId >>>', error)
    return createErrorResponse('エラーが発生しました。時間をおいて再度お試しください', 500)
  }
}
