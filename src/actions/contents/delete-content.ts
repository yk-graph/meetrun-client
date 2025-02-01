'use server'

import { RESPONSE_MESSAGE } from '@/constants'
import { prisma } from '@/lib/prisma'
import { ActionResponse } from '@/types'
import { createErrorResponse, createSuccessResponse } from '@/utils'

export const deleteContent = async ({
  gymId,
  programId,
}: {
  gymId: string
  programId: string
}): Promise<ActionResponse<string>> => {
  try {
    const content = await prisma.content.findFirst({
      where: {
        gymId,
        programId,
      },
    })
    if (!content) {
      return createErrorResponse(RESPONSE_MESSAGE.CONTENT_NOT_FOUND, 404)
    }

    await prisma.content.delete({
      where: {
        id: content.id,
      },
    })

    return createSuccessResponse(RESPONSE_MESSAGE.CONTENT_DELETE_SUCCESS)
  } catch (error) {
    console.error('[ERROR] deleteContent >>>', error)
    return createErrorResponse(RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR, 500)
  }
}
