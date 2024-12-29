'use server'

import { RESPONSE_MESSAGE } from '@/constants'
import { prisma } from '@/lib/prisma'
import { ActionResponse } from '@/types'
import { createErrorResponse, createSuccessResponse } from '@/utils'

export const updateNoticeRead = async (id: number): Promise<ActionResponse<string>> => {
  try {
    const noticeReadStatus = await prisma.notice.findUnique({
      where: { id },
      select: {
        isRead: true,
      },
    })

    if (!noticeReadStatus) {
      return createErrorResponse(RESPONSE_MESSAGE.NOTICE_NOT_FOUND, 404)
    }

    const notice = await prisma.notice.update({
      where: { id },
      data: {
        isRead: !noticeReadStatus,
      },
    })

    return createSuccessResponse(RESPONSE_MESSAGE.NOTICE_UPDATE_SUCCESS, 200)
  } catch (error) {
    console.error('[ERROR] updateNoticeRead >>>', error)
    return createErrorResponse(RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR, 500)
  }
}
