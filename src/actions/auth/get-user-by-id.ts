import { RESPONSE_MESSAGE } from '@/constants'
import { prisma } from '@/lib/prisma'
import { ActionResponse, UserType } from '@/types'
import { createErrorResponse, createSuccessResponse } from '@/utils'

export const getUserById = async (id: string): Promise<ActionResponse<UserType>> => {
  try {
    const fetchData = await prisma.user.findUnique({
      where: { id },
    })

    if (!fetchData) {
      return createErrorResponse(RESPONSE_MESSAGE.USER_NOT_FOUND, 404)
    }

    // Tips: 特定のプロパティを取り除き削除する方法
    const { password, ...user } = fetchData

    return createSuccessResponse(user)
  } catch (error) {
    console.error('[ERROR] getUserById >>>', error)
    return createErrorResponse(RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR, 500)
  }
}
