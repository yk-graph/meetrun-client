'use server'

import { RESPONSE_MESSAGE } from '@/constants'
import { prisma } from '@/lib/prisma'
import { ActionResponse } from '@/types'
import { createErrorResponse, createSuccessResponse } from '@/utils'

export const entryContent = async (userId: string, contentId: string): Promise<ActionResponse<string>> => {
  try {
    await prisma.entry.create({
      data: {
        userId,
        contentId,
      },
    })

    return createSuccessResponse(RESPONSE_MESSAGE.ENTRY_CREATE_SUCCESS, 201)
  } catch (error) {
    console.error('[ERROR] entryContent >>>', error)
    return createErrorResponse(RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR, 500)
  }
}
