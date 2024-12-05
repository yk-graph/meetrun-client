'use server'

import { prisma } from '@/lib/prisma'
import { ActionResponse } from '@/types'
import { EventResult } from '@/types/event'
import { createErrorResponse, createSuccessResponse } from '@/utils'

export const getEventsByGymId = async (gymId: string): Promise<ActionResponse<EventResult[]>> => {
  try {
    const events = await prisma.event.findMany({
      where: {
        gymId,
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
            gym: true,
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

export const getEventsByUserId = async (userId: string): Promise<ActionResponse<EventResult[]>> => {
  try {
    const events = await prisma.event.findMany({
      where: {
        gymProgram: {
          program: {
            creatorId: userId,
          },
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
            gym: true,
          },
        },
      },
    })

    if (!events.length) {
      return createErrorResponse('該当するイベントはありません', 404)
    }

    return createSuccessResponse(events)
  } catch (error) {
    console.error('[ERROR] getEventsByUserId >>>', error)
    return createErrorResponse('エラーが発生しました。時間をおいて再度お試しください', 500)
  }
}
