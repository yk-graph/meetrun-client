'use server'

import { RESPONSE_MESSAGE } from '@/constants'
import { prisma } from '@/lib/prisma'
import { ActionResponse } from '@/types'
import { createErrorResponse, createSuccessResponse } from '@/utils'

// userid...リクエストを送ったユーザーID targetId...リクエストを受けたユーザーID
export const RequestMatch = async (userId: string, targetId: string): Promise<ActionResponse<string>> => {
  try {
    await prisma.match.create({
      data: {
        id: `${userId}${targetId}`,
        userId,
        targetId,
      },
    })

    return createSuccessResponse(RESPONSE_MESSAGE.MATCH_CREATE_SUCCESS, 201)
  } catch (error) {
    console.error('[ERROR] RequestMatch >>>', error)
    return createErrorResponse(RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR, 500)
  }
}
