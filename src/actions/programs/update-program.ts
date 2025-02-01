'use server'

import { RESPONSE_MESSAGE } from '@/constants'
import { prisma } from '@/lib/prisma'
import { ActionResponse } from '@/types'
import { createErrorResponse, createSuccessResponse } from '@/utils'
import { type ProgramSchemaType } from '@/validations'

// Tips: Omitを使ってimageFile, selectUsers を省いた型を作成する
export const updateProgram = async (values: ProgramSchemaType): Promise<ActionResponse<string>> => {
  try {
    // program の imageUrl が存在しない場合はエラーを返す
    let updateImageUrl: string
    if (!values.currentImageUrl) {
      return createErrorResponse(RESPONSE_MESSAGE.IMAGE_BAD_REQUEST, 400)
    } else if (!values.imageUrl) {
      updateImageUrl = values.currentImageUrl
    } else {
      updateImageUrl = values.imageUrl
    }
    // noteが存在する場合は、noteの中身は全て必須になっていなければならない
    if (values.notes.length > 0) {
      const isNoteError = values.notes.some(
        (note) => !note.title && !note.body && (!note.imageUrl || !note.currentImageUrl),
      )
      if (isNoteError) {
        return createErrorResponse(RESPONSE_MESSAGE.NOTE_BAD_REQUEST, 400)
      }
    }
    // creator が存在しない場合はエラーを返す
    const creatorId = values.creator?.userId
    if (!creatorId) {
      return createErrorResponse(RESPONSE_MESSAGE.BAD_REQUEST, 400)
    }

    // Tips: トランザクション処理を実行 | 複数のデータベース操作を一括で処理するための方法
    await prisma.$transaction(async (prisma) => {
      // 1. programを更新する
      await prisma.program.update({
        where: { id: values.id },
        data: {
          title: values.title,
          description: values.description,
          category: values.category,
          imageUrl: updateImageUrl,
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
        },
      })

      // 2. note情報を削除して再登録する
      await prisma.programNote.deleteMany({
        where: { programId: values.id },
      })
      await prisma.programNote.createMany({
        data: values.notes.map((note) => ({
          programId: values.id,
          title: note.title,
          body: note.body,
          imageUrl: note.imageUrl || (note.currentImageUrl as string),
        })),
      })
    })

    return createSuccessResponse(RESPONSE_MESSAGE.PROGRAM_UPDATE_SUCCESS, 201)
  } catch (error) {
    console.error('[ERROR] updateProgram >>>', error)
    return createErrorResponse(RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR, 500)
  }
}
