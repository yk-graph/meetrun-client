'use server'

import { RESPONSE_MESSAGE } from '@/constants'
import { prisma } from '@/lib/prisma'
import { ActionResponse } from '@/types'
import { createErrorResponse, createSuccessResponse, generateNanoId } from '@/utils'
import { type ProgramSchemaType } from '@/validations'

// 定期開催プログラムの登録処理
export const createProgram = async (values: Omit<ProgramSchemaType, 'imageFile'>): Promise<ActionResponse<string>> => {
  try {
    const { creatorId, gymId, title, description, message, imageUrl, category, programNotes } = values

    if (!imageUrl || imageUrl === undefined || imageUrl === '') {
      return createErrorResponse('画像がアップロードされていません', 400)
    }

    // ProgramNotesの値が存在するオブジェクトのみを登録する
    const filteredProgramNotes = programNotes.filter(
      (note) => !(note.title === undefined || note.title === '' || note.content === undefined || note.content === ''),
    ) as { title: string; content: string }[]
    const insertProgramNotes = filteredProgramNotes.length ? filteredProgramNotes : undefined

    // 開始日時と終了日時の情報を整形する
    // const insertStartAt = new Date(startAt.date.setHours(Number(startAt.hour), Number(startAt.minute)))
    // const insertLimitAt = new Date(limitAt.date.setHours(Number(limitAt.hour), Number(limitAt.minute)))

    const program = await prisma.program.create({
      data: {
        id: generateNanoId(),
        creatorId,
        title,
        description,
        message,
        imageUrl,
        category,
        metaTitle: '',
        metaDescription: '',
        notes: {
          create: insertProgramNotes,
        },
        gymPrograms: {
          create: {
            gymId,
          },
        },
      },
    })

    return createSuccessResponse(program.id, 201)
  } catch (error) {
    console.error('[ERROR] createProgram >>>', error)
    return createErrorResponse(RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR, 500)
  }
}
