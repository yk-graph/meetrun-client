'use server'

import { RESPONSE_MESSAGE } from '@/constants'
import { prisma } from '@/lib/prisma'
import { ActionResponse } from '@/types'
import { createErrorResponse, createSuccessResponse, generateNanoId } from '@/utils'

export const createContent = async ({
  gymId,
  programId,
}: {
  gymId: string
  programId: string
}): Promise<ActionResponse<string>> => {
  try {
    // 既にコンテンツが存在する場合はエラーを返す
    const existingContent = await prisma.content.findFirst({
      where: {
        gymId,
        programId,
      },
    })
    if (existingContent) {
      return createErrorResponse(RESPONSE_MESSAGE.CONTENT_ALREADY_EXISTS, 400)
    }

    await prisma.content.create({
      data: {
        id: `${gymId}${programId}`,
        gymId,
        programId,
      },
    })

    return createSuccessResponse(RESPONSE_MESSAGE.CONTENT_CREATE_SUCCESS, 201)
  } catch (error) {
    console.error('[ERROR] createContent >>>', error)
    return createErrorResponse(RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR, 500)
  }
}
