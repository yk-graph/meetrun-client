import { User } from '@prisma/client'

import { RESPONSE_MESSAGE } from '@/constants'
import { prisma } from '@/lib/prisma'
import { ActionResponse } from '@/types'
import { createErrorResponse, createSuccessResponse } from '@/utils'

export const getUserByEmail = async (email: string): Promise<ActionResponse<User>> => {
  try {
    const user = await prisma.user.findUnique({
      where: { email },
    })

    if (!user) {
      return createErrorResponse(RESPONSE_MESSAGE.USER_NOT_FOUND, 404)
    }

    return createSuccessResponse(user)
  } catch (error) {
    console.error('[ERROR] getUserByEmail >>>', error)
    return createErrorResponse(RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR, 500)
  }
}
