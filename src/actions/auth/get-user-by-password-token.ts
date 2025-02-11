import { RESPONSE_MESSAGE } from '@/constants'
import { prisma } from '@/lib/prisma'
import { ActionResponse, UserType } from '@/types'
import { createErrorResponse, createSuccessResponse } from '@/utils'

export const getUserByPasswordToken = async (token: string): Promise<ActionResponse<UserType>> => {
  try {
    const validToken = await prisma.passwordResetToken.findUnique({
      where: {
        token,
        // 現在時刻がexpiredAt以前であること
        expiredAt: {
          gte: new Date(),
        },
      },
    })

    if (!validToken) {
      return createErrorResponse(RESPONSE_MESSAGE.INVALID_PASSWORD_RESET_TOKEN, 400)
    }

    // tokenが有効な場合、ユーザー情報を取得
    const fetchData = await prisma.user.findUnique({
      where: {
        id: validToken.userId,
      },
    })

    if (!fetchData) {
      return createErrorResponse(RESPONSE_MESSAGE.USER_NOT_FOUND, 404)
    }

    const { password, ...user } = fetchData

    return createSuccessResponse(user)
  } catch (error) {
    console.error('[ERROR] checkValidPasswordToken >>>', error)
    return createErrorResponse(RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR, 500)
  }
}
