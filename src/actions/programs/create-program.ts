'use server'

import { RESPONSE_MESSAGE } from '@/constants'
import { prisma } from '@/lib/prisma'
import { ActionResponse } from '@/types'
import { createErrorResponse, createSuccessResponse, generateNanoId } from '@/utils'
import { type ProgramSchemaType } from '@/validations'

export const createProgram = async (values: ProgramSchemaType): Promise<ActionResponse<string>> => {
  try {
    // imageUrl が存在しない場合はエラーを返す
    const imageUrl = values.imageUrl
    if (!imageUrl || imageUrl === undefined || imageUrl === '') {
      return createErrorResponse(RESPONSE_MESSAGE.IMAGE_BAD_REQUEST, 400)
    }
    // creator が存在しない場合はエラーを返す
    const creatorId = values.creator?.userId
    if (!creatorId) {
      return createErrorResponse(RESPONSE_MESSAGE.BAD_REQUEST, 400)
    }
    // noteが存在する場合は、noteの中身は全て必須になっていなければならない
    if (values.notes.length > 0) {
      const isNoteError = values.notes.some((note) => !note.title || !note.body || !note.imageUrl)
      if (isNoteError) {
        return createErrorResponse(RESPONSE_MESSAGE.NOTE_BAD_REQUEST, 400)
      }
    }

    await prisma.program.create({
      data: {
        id: generateNanoId(),
        title: values.title,
        description: values.description,
        category: values.category,
        imageUrl,
        fee: values.fee,
        message: values.message,
        info: values.info,
        metaTitle: values.metaTitle,
        metaDescription: values.metaDescription,
        creator: {
          connect: {
            id: creatorId,
          },
        },
        notes: {
          createMany: {
            data: values.notes.map((note) => ({
              title: note.title,
              body: note.body,
              imageUrl: note.imageUrl as string,
            })),
          },
        },
      },
    })

    return createSuccessResponse(RESPONSE_MESSAGE.PROGRAM_CREATE_SUCCESS, 201)
  } catch (error) {
    console.error('[ERROR] createProgram >>>', error)
    return createErrorResponse(RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR, 500)
  }
}
