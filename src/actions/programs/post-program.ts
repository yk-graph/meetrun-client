'use server'

import { RESPONSE_MESSAGE } from '@/constants'
import { prisma } from '@/lib/prisma'
import { ActionResponse } from '@/types'
import { createErrorResponse, createSuccessResponse, generateNanoId } from '@/utils'
import {
  RegularProgramSchema,
  type RegularProgramSchemaType,
  RequestProgramSchema,
  type RequestProgramSchemaType,
  SpotProgramSchema,
  SpotProgramSchemaType,
} from '@/validations'

// 定期開催プログラムの登録処理
export const createRegularProgram = async (values: RegularProgramSchemaType): Promise<ActionResponse<string>> => {
  try {
    const validatedFields = RegularProgramSchema.safeParse(values)

    // サーバーサイド側でエラーを検知してメッセージを返す処理
    if (!validatedFields.success) {
      return createErrorResponse('入力内容が正しくありません', 400)
    }

    const {
      creatorId,
      gymId,
      type,
      category,
      title,
      description,
      message,
      programFee,
      programNotes,
      isPublished,
      weekdays,
      startHour,
      startMinute,
    } = validatedFields.data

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
    }))

    if (type !== 'REGULAR') {
      return createErrorResponse('プログラムのタイプが違うため登録できません', 400)
    }

    await prisma.program.create({
      data: {
        id: generateNanoId(),
        creatorId,
        title,
        description,
        message,
        imageUrl: '',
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

    return createSuccessResponse(RESPONSE_MESSAGE.PROGRAM_CREATE_SUCCESS, 201)
  } catch (error) {
    console.error('[ERROR] createRegularProgram >>>', error)
    return createErrorResponse(RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR, 500)
  }
}

// リクエストプログラムの登録処理
export const createRequestProgram = async (
  values: RequestProgramSchemaType,
  currentProgramIds: string[]
): Promise<ActionResponse<string>> => {
  try {
    const validatedFields = RequestProgramSchema(currentProgramIds).safeParse(values)

    // サーバーサイド側でエラーを検知してメッセージを返す処理
    if (!validatedFields.success) {
      return createErrorResponse('入力内容が正しくありません', 400)
    }

    const { creatorId, gymId, type, category, title, description, message, programFee, programNotes, isPublished } =
      validatedFields.data

    // ProgramNotesの値が存在するオブジェクトのみを登録する
    const filteredProgramNotes = programNotes.filter(
      (note) => !(note.title === undefined || note.title === '' || note.content === undefined || note.content === '')
    ) as { title: string; content: string }[]
    const insertProgramNotes = filteredProgramNotes.length ? filteredProgramNotes : undefined

    if (type !== 'REQUEST') {
      return createErrorResponse('プログラムのタイプが違うため登録できません', 400)
    }

    await prisma.program.create({
      data: {
        id: generateNanoId(),
        creatorId,
        title,
        description,
        message,
        imageUrl: '',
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

    return createSuccessResponse(RESPONSE_MESSAGE.PROGRAM_CREATE_SUCCESS, 201)
  } catch (error) {
    console.error('[ERROR] createRequestProgram >>>', error)
    return createErrorResponse(RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR, 500)
  }
}

// 定期開催プログラムの登録処理
export const createSpotProgram = async (
  values: SpotProgramSchemaType,
  currentProgramIds: string[]
): Promise<ActionResponse<string>> => {
  try {
    const validatedFields = SpotProgramSchema(currentProgramIds).safeParse(values)

    // サーバーサイド側でエラーを検知してメッセージを返す処理
    if (!validatedFields.success) {
      return createErrorResponse('入力内容が正しくありません', 400)
    }

    const {
      creatorId,
      gymId,
      type,
      category,
      title,
      description,
      message,
      programNotes,
      isPublished,
      eventFee,
      startAt,
      limitAt,
    } = validatedFields.data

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

    await prisma.program.create({
      data: {
        id: generateNanoId(),
        creatorId,
        title,
        description,
        message,
        imageUrl: '',
        category,
        type,
        programFee: eventFee,
        isPublished,
        gymPrograms: {
          create: {
            gymId,
            events: {
              create: {
                id: generateNanoId(),
                eventFee,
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

    return createSuccessResponse(RESPONSE_MESSAGE.PROGRAM_CREATE_SUCCESS, 201)
  } catch (error) {
    console.error('[ERROR] createRegularProgram >>>', error)
    return createErrorResponse(RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR, 500)
  }
}
