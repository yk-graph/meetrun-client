'use server'

import { prisma } from '@/lib/prisma'
import { ActionResponse } from '@/types'
import { EventResult } from '@/types'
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

export const getEventsInTourCategory = async (): Promise<ActionResponse<EventResult[]>> => {
  try {
    const events = await prisma.event.findMany({
      where: {
        status: {
          in: ['OPEN', 'FIXED'],
        },
        limitAt: {
          gte: new Date(),
        },
        gymProgram: {
          program: {
            category: 'TOUR',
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
      orderBy: {
        startAt: 'asc',
      },
    })

    if (!events.length) {
      return createErrorResponse('該当するイベントはありません', 404)
    }

    // 取得したイベントの中から同じプログラム・同じジムのイベントをグループ化する
    const groups: Record<string, EventResult[]> = {}

    // Tips: キーを作成してグループ化する方法
    events.forEach((event) => {
      const key = `${event.gymId}-${event.programId}`
      if (!groups[key]) {
        groups[key] = []
      }
      groups[key].push(event)
    })

    const groupedEvents = Object.values(groups)

    // 各グループの中から最も近い日付のイベントを取得する
    const mostRecentEvents = groupedEvents.flatMap((group) => group[0])

    return createSuccessResponse(mostRecentEvents)
  } catch (error) {
    console.error('[ERROR] getEventsInTourCategory >>>', error)
    return createErrorResponse('エラーが発生しました。時間をおいて再度お試しください', 500)
  }
}

export const getEventsInEventCategory = async (): Promise<ActionResponse<EventResult[]>> => {
  try {
    const events = await prisma.event.findMany({
      where: {
        status: {
          in: ['OPEN', 'FIXED'],
        },
        limitAt: {
          gte: new Date(),
        },
        gymProgram: {
          program: {
            category: 'EVENT',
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
      orderBy: {
        startAt: 'asc',
      },
    })

    if (!events.length) {
      return createErrorResponse('該当するイベントはありません', 404)
    }

    // 取得したイベントの中から同じプログラム・同じジムのイベントをグループ化する
    const groups: Record<string, EventResult[]> = {}

    // Tips: キーを作成してグループ化する方法
    events.forEach((event) => {
      const key = `${event.gymId}-${event.programId}`
      if (!groups[key]) {
        groups[key] = []
      }
      groups[key].push(event)
    })

    const groupedEvents = Object.values(groups)

    // 各グループの中から最も近い日付のイベントを取得する
    const mostRecentEvents = groupedEvents.flatMap((group) => group[0])

    return createSuccessResponse(mostRecentEvents)
  } catch (error) {
    console.error('[ERROR] getEventsInEventCategory >>>', error)
    return createErrorResponse('エラーが発生しました。時間をおいて再度お試しください', 500)
  }
}
