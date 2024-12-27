'use server'

import { RESPONSE_MESSAGE } from '@/constants'
import { prisma } from '@/lib/prisma'
import { ActionResponse } from '@/types'
import { createErrorResponse, createSuccessResponse } from '@/utils'

// エントリー登録処理
export const createEntry = async (
  eventId: string,
  userId: string,
  entryId?: number
): Promise<ActionResponse<string>> => {
  try {
    // イベントの存在チェック
    const event = await prisma.event.findUnique({
      where: { id: eventId },
    })
    if (!event) {
      return createErrorResponse(RESPONSE_MESSAGE.EVENT_NOT_FOUND, 404)
    }

    // 更新処理の場合、エントリーの存在チェック | 新規登録の場合、エントリーの重複チェック
    if (entryId) {
      // entryIdがある === 更新処理
      const entry = await prisma.entry.findUnique({
        where: { id: entryId },
      })
      if (!entry) {
        // 更新したいエントリーが見つからない場合
        return createErrorResponse(RESPONSE_MESSAGE.ENTRY_NOT_FOUND, 404)
      } else {
        // エントリー更新
        await prisma.entry.update({
          where: { id: entryId },
          data: {
            entryStatus: 'ENTRY',
            entryAt: new Date(),
            canceledAt: null,
          },
        })

        return createSuccessResponse(RESPONSE_MESSAGE.ENTRY_UPDATE_SUCCESS, 201)
      }
    } else {
      // entryIdがない === 新規登録、もしくは一度エントリーしてキャンセルしたケース
      const existingEntry = await prisma.entry.findFirst({
        where: { eventId, userId },
      })
      if (existingEntry) {
        // エントリーが既に存在する場合 === 一度エントリーしてキャンセルしたケース（レコードは存在するがstatusがCANCELになっている場合）
        await prisma.entry.update({
          where: { id: existingEntry.id },
          data: {
            entryStatus: 'ENTRY',
            entryAt: new Date(),
            canceledAt: null,
          },
        })

        return createSuccessResponse(RESPONSE_MESSAGE.ENTRY_UPDATE_SUCCESS, 201)
      } else {
        // エントリーが存在しない場合 === 新規登録
        await prisma.entry.create({
          data: {
            eventId,
            userId,
            entryAt: new Date(),
          },
        })

        return createSuccessResponse(RESPONSE_MESSAGE.ENTRY_CREATE_SUCCESS, 201)
      }
    }
  } catch (error) {
    console.error('[ERROR] createEvents >>>', error)
    return createErrorResponse(RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR, 500)
  }
}

// エントリー削除処理
export const cancelEntry = async (entryId: number): Promise<ActionResponse<string>> => {
  try {
    // エントリーの存在チェック
    const entry = await prisma.entry.findUnique({
      where: { id: entryId },
    })
    if (!entry) {
      return createErrorResponse(RESPONSE_MESSAGE.ENTRY_NOT_FOUND, 404)
    }

    // エントリー削除
    await prisma.entry.update({
      where: { id: entryId },
      data: {
        entryStatus: 'CANCEL',
        canceledAt: new Date(),
      },
    })

    return createSuccessResponse(RESPONSE_MESSAGE.ENTRY_CANCEL_SUCCESS, 200)
  } catch (error) {
    console.error('[ERROR] cancelEntry >>>', error)
    return createErrorResponse(RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR, 500)
  }
}
