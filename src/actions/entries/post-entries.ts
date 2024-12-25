'use server'

import { RESPONSE_MESSAGE } from '@/constants'
import { prisma } from '@/lib/prisma'
import { ActionResponse } from '@/types'
import { createErrorResponse, createSuccessResponse } from '@/utils'

// エントリー登録処理（新規）
export const createEntry = async (eventId: string, userId: string): Promise<ActionResponse<string>> => {
  try {
    // イベントの存在チェック
    const event = await prisma.event.findUnique({
      where: { id: eventId },
    })
    if (!event) {
      return createErrorResponse(RESPONSE_MESSAGE.EVENT_NOT_FOUND, 404)
    }

    // エントリーの重複チェック
    const existingEntry = await prisma.entry.findFirst({
      where: { eventId, userId },
    })
    if (existingEntry) {
      return createErrorResponse(RESPONSE_MESSAGE.ENTRY_EXISTS, 400)
    }

    // エントリー登録
    await prisma.entry.create({
      data: {
        eventId,
        userId,
        entryAt: new Date(),
      },
    })

    return createSuccessResponse(RESPONSE_MESSAGE.ENTRY_CREATE_SUCCESS, 201)
  } catch (error) {
    console.error('[ERROR] createEvents >>>', error)
    return createErrorResponse(RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR, 500)
  }
}
