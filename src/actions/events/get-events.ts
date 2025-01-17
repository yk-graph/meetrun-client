'use server'

import { EventStatus } from '@prisma/client'

import { FETCH_EVENT_LIMIT } from '@/constants'
import { prisma } from '@/lib/prisma'
import { ActionResponse, EventResult, EventSearchParams, EventSearchResult } from '@/types'
import { convertStringToDate, createErrorResponse, createSuccessResponse } from '@/utils'

export const getEvent = async (
  gymId: string,
  programId: string,
  calenderCode: string,
): Promise<ActionResponse<EventResult>> => {
  try {
    const event = await prisma.event.findFirst({
      where: {
        gymId,
        programId,
        calenderCode,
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

export const getEvents = async ({ searchParams }: EventSearchParams): Promise<ActionResponse<EventSearchResult>> => {
  const { date, prefectureCode, cityCode, category, keyword, page } = searchParams

  const skip = page ? (page - 1) * FETCH_EVENT_LIMIT : undefined // 指定した件数ごとにページネーションする

  // Tips: 日付指定で検索する場合、該当日の00:00:00から23:59:59までのイベントを取得する
  const jstDate = date && convertStringToDate(date)
  const startDate = jstDate && new Date(jstDate.getTime() - 9 * 60 * 60 * 1000) // UTCに変換
  const endDate = startDate && new Date(startDate.getTime() + 24 * 60 * 60 * 1000)

  const query = {
    where: {
      status: {
        in: ['OPEN', 'FIXED'] as EventStatus[],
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
          prefectureCode: prefectureCode ? prefectureCode : undefined,
          cityCode: cityCode ? cityCode : undefined,
        },
        program: {
          category,
        },
      },
      OR: [
        { gymProgram: { gym: { name: { contains: keyword } } } },
        { gymProgram: { gym: { tagline: { contains: keyword } } } },
        { gymProgram: { gym: { access: { contains: keyword } } } },
        { gymProgram: { program: { title: { contains: keyword } } } },
        { gymProgram: { program: { description: { contains: keyword } } } },
        { gymProgram: { program: { message: { contains: keyword } } } },
      ],
    },
  }

  try {
    const count = await prisma.event.count({ ...query })

    const events = await prisma.event.findMany({
      ...query,
      take: FETCH_EVENT_LIMIT, // 1ページに表示する件数の指定
      skip, // 何件目から取得するかの指定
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

    const result = {
      count,
      events,
    }

    return createSuccessResponse(result)
  } catch (error) {
    console.error('[ERROR] getEvents >>>', error)
    return createErrorResponse('エラーが発生しました。時間をおいて再度お試しください', 500)
  }
}

export const getEventsByGymProgramId = async (
  gymId: string,
  programId: string,
): Promise<ActionResponse<EventResult[]>> => {
  const now = new Date()

  try {
    const events = await prisma.event.findMany({
      where: {
        gymId,
        programId,
        // 受付開始日時が現在時刻より後のもの、かつ30日以内のものを表示
        limitAt: {
          gte: now,
          lte: new Date(now.getTime() + 1000 * 60 * 60 * 24 * 30),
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

export const getAllEventIds = async (): Promise<{ id: string }[] | null> => {
  try {
    const eventIds = await prisma.event.findMany({
      select: {
        id: true,
      },
    })

    return eventIds
  } catch {
    return null
  }
}
