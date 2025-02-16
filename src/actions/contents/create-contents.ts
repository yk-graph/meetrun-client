'use server'

import { RESPONSE_MESSAGE } from '@/constants'
import { prisma } from '@/lib/prisma'
import { ActionResponse } from '@/types'
import { createErrorResponse, createSuccessResponse } from '@/utils'

export const createContents = async ({
  gymIds,
  programId,
}: {
  gymIds: string[]
  programId: string
}): Promise<ActionResponse<string>> => {
  try {
    // 既にコンテンツが存在する場合はエラーを返す
    const existingContents = await prisma.content.findMany({
      where: {
        gymId: {
          in: gymIds,
        },
        programId,
      },
    })

    if (existingContents.length) {
      return createErrorResponse(RESPONSE_MESSAGE.CONTENT_ALREADY_EXISTS, 400)
    }

    await prisma.content.createMany({
      data: gymIds.map((gymId) => ({
        id: `${gymId}${programId}`,
        gymId,
        programId,
      })),
    })

    return createSuccessResponse(RESPONSE_MESSAGE.CONTENT_CREATE_SUCCESS, 201)
  } catch (error) {
    console.error('[ERROR] createContents >>>', error)
    return createErrorResponse(RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR, 500)
  }
}
