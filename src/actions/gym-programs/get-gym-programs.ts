'use server'

import { prisma } from '@/lib/prisma'
import { ActionResponse, GymProgramResult, PublishGymProgramsResult } from '@/types'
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

// ジムに紐づくレギュラープログラムの取得(gymId)
export const getGymProgramsByGymId = async (gymId: string): Promise<ActionResponse<GymProgramResult[]>> => {
  try {
    const gymPrograms = await prisma.gymProgram.findMany({
      where: {
        gymId,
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

    if (!gymPrograms.length) {
      return createErrorResponse('該当するプログラムはありません', 404)
    }

    return createSuccessResponse(gymPrograms)
  } catch (error) {
    console.error('[ERROR] getGymProgramsByGymId >>>', error)
    return createErrorResponse('エラーが発生しました。時間をおいて再度お試しください', 500)
  }
}

// ジムに紐づくレギュラープログラムの取得(userId)
export const getGymProgramsByUserId = async (userId: string): Promise<ActionResponse<GymProgramResult[]>> => {
  try {
    const gymPrograms = await prisma.gymProgram.findMany({
      where: {
        program: {
          creatorId: userId,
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

    if (!gymPrograms.length) {
      return createErrorResponse('該当するプログラムはありません', 404)
    }

    return createSuccessResponse(gymPrograms)
  } catch (error) {
    console.error('[ERROR] getGymProgramsByUserId >>>', error)
    return createErrorResponse('エラーが発生しました。時間をおいて再度お試しください', 500)
  }
}

// Gymの詳細ページで表示するジムプログラムとイベントの取得
export const getPublishGymPrograms = async (gymId: string): Promise<ActionResponse<PublishGymProgramsResult[]>> => {
  // 今日から1週間分の日付を取得
  const oneWeekDateArray = Array.from({ length: 7 }, (_, i) => {
    const date = new Date()
    date.setDate(date.getDate() + i)
    return date
  })

  try {
    const regularPrograms = await prisma.gymProgram.findMany({
      where: {
        gymId,
        program: {
          isPublished: true, // 公開されているプログラムのみ取得
          type: 'REGULAR', // レギュラープログラムとリクエストプログラムのみ取得
        },
      },
      include: {
        program: {
          include: {
            creator: true,
            schedules: true,
          },
        },
      },
    })

    const requestPrograms = await prisma.gymProgram.findMany({
      where: {
        gymId,
        program: {
          isPublished: true, // 公開されているプログラムのみ取得
          type: 'REQUEST', // レギュラープログラムとリクエストプログラムのみ取得
        },
      },
      include: {
        program: {
          include: {
            creator: true,
          },
        },
      },
    })

    const events = await prisma.event.findMany({
      where: {
        gymId,
        isFixed: true, // 日程が確定しているイベントのみ取得
        gymProgram: {
          program: {
            isPublished: true, // 公開されているプログラムのみ取得
          },
        },
      },
      include: {
        gymProgram: {
          include: {
            program: {
              include: {
                creator: true,
              },
            },
          },
        },
      },
    })

    const regularProgramLists = regularPrograms
      .flatMap(({ program }) =>
        program.schedules.map((schedule) => {
          // 該当する曜日の日付を見つける
          const matchingDate = oneWeekDateArray.find((date) => date.getDay() === schedule.weekday)

          // 見つかった日付に時刻を設定
          const startAt = matchingDate
            ? new Date(
                matchingDate.getFullYear(),
                matchingDate.getMonth(),
                matchingDate.getDate(),
                Number(schedule.startHour),
                Number(schedule.startMinute)
              )
            : null
          const limitAt = matchingDate
            ? new Date(
                matchingDate.getFullYear(),
                matchingDate.getMonth(),
                matchingDate.getDate(),
                Number(schedule.limitHour),
                Number(schedule.limitMinute)
              )
            : null

          return {
            ...program,
            gymId,
            startAt,
            limitAt,
          }
        })
      )
      // エントリー締め切りが過ぎているプログラムを除外
      .filter((program) => program.limitAt && program.limitAt >= new Date())

    const requestProgramLists = requestPrograms.map(({ program }) => ({
      ...program,
      gymId,
      startAt: null,
      limitAt: null,
    }))

    const eventLists = events
      .map((event) => ({
        ...event.gymProgram.program,
        event,
        gymId,
        startAt: event.startAt,
        limitAt: event.limitAt,
      }))
      // エントリー締め切りが過ぎているプログラムを除外
      .filter((program) => program.limitAt && program.limitAt >= new Date())

    // Tips: 重複する2つの配列を結合する処理
    const mergedPrograms = [...regularProgramLists, ...eventLists]
      .filter((item, index, self) => index === self.findIndex((element) => element.startAt === item.startAt))
      .sort((a, b) => {
        if (!a.startAt) return 1 // aがnullの場合は後ろへ
        if (!b.startAt) return -1 // bがnullの場合は後ろへ
        return +new Date(a.startAt) - +new Date(b.startAt)
      })

    const resultData = [...mergedPrograms, ...requestProgramLists]

    return createSuccessResponse(resultData)
  } catch (error) {
    console.error('[ERROR] getGymProgramsAndEvents >>>', error)
    return createErrorResponse('エラーが発生しました。時間をおいて再度お試しください', 500)
  }
}
