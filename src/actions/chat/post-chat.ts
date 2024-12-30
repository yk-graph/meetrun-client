'use server'

import { RESPONSE_MESSAGE } from '@/constants'
import { prisma } from '@/lib/prisma'

import { ActionResponse } from '@/types'
import { createErrorResponse, createSuccessResponse } from '@/utils'
import { ChatMessageSchema, type ChatMessageSchemaType } from '@/validations'

export const postChat = async (values: ChatMessageSchemaType): Promise<ActionResponse<string>> => {
  try {
    const validatedFields = ChatMessageSchema.safeParse(values)

    if (!validatedFields.success) {
      return createErrorResponse('入力された値がただしくありません', 400)
    }

    const newChat = await prisma.chat.create({
      data: {
        ...validatedFields.data,
      },
    })

    return createSuccessResponse(RESPONSE_MESSAGE.CHAT_CREATE_SUCCESS)
  } catch (error) {
    console.error('[ERROR] postChat >>>', error)
    return createErrorResponse(RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR, 500)
  }
}
