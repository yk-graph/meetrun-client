import { RESPONSE_MESSAGE } from '@/constants'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { ActionResponse, UserType } from '@/types'
import { createErrorResponse, createSuccessResponse } from '@/utils'

export const getCurrentUser = async (): Promise<ActionResponse<UserType>> => {
  const session = await auth()

  if (!session) {
    return createErrorResponse(RESPONSE_MESSAGE.UNAUTHORIZED, 401)
  }

  try {
    const fetchData = await prisma.user.findUnique({
      where: {
        id: session.user.id,
      },
    })

    if (!fetchData) {
      return createErrorResponse(RESPONSE_MESSAGE.USER_NOT_FOUND, 404)
    }

    const { password, ...user } = fetchData

    return createSuccessResponse(user)
  } catch (error) {
    console.error('[ERROR] getCurrentUser >>>', error)
    return createErrorResponse(RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR, 500)
  }
}
