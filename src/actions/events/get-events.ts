'use server'

import { prisma } from '@/lib/prisma'
import { ActionResponse, EventResult } from '@/types'
import { EventSearchParams } from '@/types/event'
import { createErrorResponse, createSuccessResponse } from '@/utils'
import { convertStringToDate } from '@/utils'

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

export const getEvents = async ({ searchParams }: EventSearchParams): Promise<ActionResponse<EventResult[]>> => {
  const { date, cityCode, category } = searchParams

  // Tips: 日付指定で検索する場合、該当日の00:00:00から23:59:59までのイベントを取得する
  const startDate = date && convertStringToDate(date)
  const endDate = startDate && new Date(startDate.getTime() + 24 * 60 * 60 * 1000)

  try {
    const events = await prisma.event.findMany({
      where: {
        status: {
          in: ['OPEN', 'FIXED'],
        },
        limitAt: {
          gte: new Date(),
        },
        startAt: {
          gte: startDate, // 指定日付の00:00:00
          lt: endDate, // 翌日の00:00:00 | lt は未満なので当日の23:59:59
        },
        gymProgram: {
          gym: {
            cityCode,
          },
          program: {
            category,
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
      take: 40,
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

export const getEventsByGymProgramId = async (
  gymId: string,
  programId: string
): Promise<ActionResponse<EventResult[]>> => {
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
    console.error('[ERROR] getEventsByGymProgramId >>>', error)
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
