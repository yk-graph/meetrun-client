'use server'

import { RESPONSE_MESSAGE } from '@/constants'
import { prisma } from '@/lib/prisma'

import { ActionResponse, ChatResult } from '@/types'
import { createErrorResponse, createSuccessResponse } from '@/utils'

export const getChatsByEventId = async (eventId: string): Promise<ActionResponse<ChatResult[]>> => {
  try {
    const chats = await prisma.chat.findMany({
      where: {
        eventId,
      },
      include: {
        user: true,
      },
      orderBy: {
        createdAt: 'asc',
      },
    })

    if (!chats) {
      return createErrorResponse('チャットが見つかりませんでした', 404)
    }

    return createSuccessResponse(chats)
  } catch (error) {
    console.error('[ERROR] getChatsByEventId >>>', error)
    return createErrorResponse(RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR, 500)
  }
}
