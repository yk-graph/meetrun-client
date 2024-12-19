'use server'

import { prisma } from '@/lib/prisma'
import { ActionResponse } from '@/types'
import { EventResult } from '@/types/event'
import { createErrorResponse, createSuccessResponse } from '@/utils'

export const getEvent = async (
  gymId: string,
  programId: string,
  eventId: string
): Promise<ActionResponse<EventResult>> => {
  try {
    const event = await prisma.event.findFirst({
      where: {
        id: eventId,
        gymId,
        programId,
      },
      include: {
        entries: {
          include: {
            user: true,
          },
        },
        gymProgram: {
          include: {
            program: {
              include: {
                creator: true,
                notes: true,
              },
            },
            gym: true,
          },
        },
      },
    })

    if (!event) {
      return createErrorResponse('該当するイベントはありません', 404)
    }

    return createSuccessResponse(event)
  } catch (error) {
    console.error('[ERROR] getEvent >>>', error)
    return createErrorResponse('エラーが発生しました。時間をおいて再度お試しください', 500)
  }
}

export const getEvents = async (gymId: string, programId: string): Promise<ActionResponse<EventResult[]>> => {
  try {
    const events = await prisma.event.findMany({
      where: {
        gymId,
        programId,
      },
      include: {
        entries: {
          include: {
            user: true,
          },
        },
        gymProgram: {
          include: {
            program: {
              include: {
                creator: true,
                notes: true,
              },
            },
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
    console.error('[ERROR] getEvents >>>', error)
    return createErrorResponse('エラーが発生しました。時間をおいて再度お試しください', 500)
  }
}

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
            program: {
              include: {
                creator: true,
                notes: true,
              },
            },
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
            program: {
              include: {
                creator: true,
                notes: true,
              },
            },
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
