'use server'

import { RESPONSE_MESSAGE } from '@/constants'
import { prisma } from '@/lib/prisma'
import { ActionResponse } from '@/types'
import { createErrorResponse, createSuccessResponse } from '@/utils'

export const activate = async (userId: string, token: string): Promise<ActionResponse<string>> => {
  try {
    // Tips: トランザクション処理を実行 | 複数のデータベース操作を一括で処理するための方法
    await prisma.$transaction(async (prisma) => {
      // userテーブルの更新
      const user = await prisma.user.update({
        where: {
          id: userId,
        },
        data: {
          isVerified: true,
        },
      })

      // activateTokenテーブルの更新
      await prisma.activateToken.update({
        where: {
          userId,
          token,
        },
        data: {
          activatedAt: new Date(), // 例: 使用日時を記録
        },
      })
    })

    return createSuccessResponse(RESPONSE_MESSAGE.ACTIVATE_SUCCESS, 200)
  } catch (error) {
    return createErrorResponse(RESPONSE_MESSAGE.ACTIVATE_FAILED, 500)
  }
}
