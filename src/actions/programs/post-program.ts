'use server'

import { RESPONSE_MESSAGE } from '@/constants'
import { prisma } from '@/lib/prisma'
import { ActionResponse } from '@/types'
import { createErrorResponse, createSuccessResponse, generateNanoId } from '@/utils'
import {
  type RegularProgramSchemaType,
  type RequestProgramSchemaType,
  SpotProgramSchema,
  SpotProgramSchemaType,
} from '@/validations'

// 定期開催プログラムの登録処理
export const createRegularProgram = async (
  values: Omit<RegularProgramSchemaType, 'imageFile'>
): Promise<ActionResponse<string>> => {
  try {
    const {
      creatorId,
      gymId,
      type,
      category,
      title,
      description,
      message,
      imageUrl,
      programFee,
      programNotes,
      isPublished,
      weekdays,
      startHour,
      startMinute,
    } = values

    if (!imageUrl || imageUrl === undefined || imageUrl === '') {
      return createErrorResponse('画像がアップロードされていません', 400)
    }

    // ProgramNotesの値が存在するオブジェクトのみを登録する
    const filteredProgramNotes = programNotes.filter(
      (note) => !(note.title === undefined || note.title === '' || note.content === undefined || note.content === '')
    ) as { title: string; content: string }[]
    const insertProgramNotes = filteredProgramNotes.length ? filteredProgramNotes : undefined

    // 定期開催の曜日の情報を整形する
    const insertWeekdays = weekdays.map((weekday) => ({
      weekday: Number(weekday),
      startHour,
      startMinute,
      limitHour: '00', // 受付締切時刻は当日の00:00に設定（マイページから変更可能）
      limitMinute: '00',
    }))

    if (type !== 'REGULAR') {
      return createErrorResponse('プログラムのタイプが違うため登録できません', 400)
    }

    const program = await prisma.program.create({
      data: {
        id: generateNanoId(),
        creatorId,
        title,
        description,
        message,
        imageUrl,
        category,
        type,
        programFee,
        isPublished,
        gymPrograms: {
          create: {
            gymId,
          },
        },
        notes: {
          create: insertProgramNotes,
        },
        schedules: {
          create: insertWeekdays,
        },
      },
    })

    return createSuccessResponse(program.id, 201)
  } catch (error) {
    console.error('[ERROR] createRegularProgram >>>', error)
    return createErrorResponse(RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR, 500)
  }
}

// リクエストプログラムの登録処理
export const createRequestProgram = async (
  values: Omit<RequestProgramSchemaType, 'imageFile'>
): Promise<ActionResponse<string>> => {
  try {
    const {
      creatorId,
      gymId,
      type,
      category,
      title,
      description,
      message,
      imageUrl,
      programFee,
      programNotes,
      isPublished,
    } = values

    if (!imageUrl || imageUrl === undefined || imageUrl === '') {
      return createErrorResponse('画像がアップロードされていません', 400)
    }

    // ProgramNotesの値が存在するオブジェクトのみを登録する
    const filteredProgramNotes = programNotes.filter(
      (note) => !(note.title === undefined || note.title === '' || note.content === undefined || note.content === '')
    ) as { title: string; content: string }[]
    const insertProgramNotes = filteredProgramNotes.length ? filteredProgramNotes : undefined

    if (type !== 'REQUEST') {
      return createErrorResponse('プログラムのタイプが違うため登録できません', 400)
    }

    const program = await prisma.program.create({
      data: {
        id: generateNanoId(),
        creatorId,
        title,
        description,
        message,
        imageUrl,
        category,
        type,
        programFee,
        isPublished,
        gymPrograms: {
          create: {
            gymId,
          },
        },
        notes: {
          create: insertProgramNotes,
        },
      },
    })

    return createSuccessResponse(program.id, 201)
  } catch (error) {
    console.error('[ERROR] createRequestProgram >>>', error)
    return createErrorResponse(RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR, 500)
  }
}

// 定期開催プログラムの登録処理
export const createSpotProgram = async (
  values: Omit<SpotProgramSchemaType, 'imageFile'>
): Promise<ActionResponse<string>> => {
  try {
    const {
      creatorId,
      gymId,
      type,
      category,
      title,
      description,
      message,
      imageUrl,
      programFee,
      programNotes,
      isPublished,
      startAt,
      limitAt,
    } = values

    if (!imageUrl || imageUrl === undefined || imageUrl === '') {
      return createErrorResponse('画像がアップロードされていません', 400)
    }

    // ProgramNotesの値が存在するオブジェクトのみを登録する
    const filteredProgramNotes = programNotes.filter(
      (note) => !(note.title === undefined || note.title === '' || note.content === undefined || note.content === '')
    ) as { title: string; content: string }[]
    const insertProgramNotes = filteredProgramNotes.length ? filteredProgramNotes : undefined

    // 開始日時と終了日時の情報を整形する
    const insertStartAt = new Date(startAt.date.setHours(Number(startAt.hour), Number(startAt.minute)))
    const insertLimitAt = new Date(limitAt.date.setHours(Number(limitAt.hour), Number(limitAt.minute)))

    if (type !== 'SPOT') {
      return createErrorResponse('プログラムのタイプが違うため登録できません', 400)
    }

    const program = await prisma.program.create({
      data: {
        id: generateNanoId(),
        creatorId,
        title,
        description,
        message,
        imageUrl,
        category,
        type,
        programFee,
        isPublished,
        gymPrograms: {
          create: {
            gymId,
            events: {
              create: {
                id: generateNanoId(),
                isFixed: true,
                startAt: insertStartAt,
                limitAt: insertLimitAt,
              },
            },
          },
        },
        notes: {
          create: insertProgramNotes,
        },
      },
    })

    return createSuccessResponse(program.id, 201)
  } catch (error) {
    console.error('[ERROR] createRegularProgram >>>', error)
    return createErrorResponse(RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR, 500)
  }
}
