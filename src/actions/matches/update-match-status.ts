'use server'

import { RESPONSE_MESSAGE } from '@/constants'
import { prisma } from '@/lib/prisma'
import { ActionResponse } from '@/types'
import { createErrorResponse, createSuccessResponse } from '@/utils'

export const updateMatchStatus = async (matchId: string, status: boolean): Promise<ActionResponse<string>> => {
  try {
    await prisma.match.update({
      where: { id: matchId },
      data: {
        status: !status,
      },
    })

    return createSuccessResponse(RESPONSE_MESSAGE.MATCH_UPDATE_SUCCESS, 201)
  } catch (error) {
    console.error('[ERROR] updateMatchStatus >>>', error)
    return createErrorResponse(RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR, 500)
  }
}
