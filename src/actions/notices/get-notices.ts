'use server'

import { Notice } from '@prisma/client'

import { RESPONSE_MESSAGE } from '@/constants'
import { prisma } from '@/lib/prisma'
import { ActionResponse } from '@/types'
import { createErrorResponse, createSuccessResponse } from '@/utils'

export const getNotices = async (userId: string): Promise<ActionResponse<Notice[]>> => {
  try {
    const notices = await prisma.notice.findMany({
      where: {
        userId,
      },
      orderBy: {
        createdAt: 'desc',
      },
    })

    if (!notices.length) {
      return createErrorResponse(RESPONSE_MESSAGE.NOTICE_NOT_FOUND, 404)
    }

    return createSuccessResponse(notices)
  } catch (error) {
    console.error('[ERROR] getNotices >>>', error)
    return createErrorResponse(RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR, 500)
  }
}

export const getUnReadNoticeCount = async (userId: string): Promise<ActionResponse<number>> => {
  try {
    const noticeCount = await prisma.notice.count({
      where: {
        userId,
        isRead: false,
      },
    })

    if (!noticeCount) {
      return createErrorResponse(RESPONSE_MESSAGE.NOTICE_NOT_FOUND, 404)
    }

    return createSuccessResponse(noticeCount)
  } catch (error) {
    console.error('[ERROR] getUnReadNotices >>>', error)
    return createErrorResponse(RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR, 500)
  }
}
