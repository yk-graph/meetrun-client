'use server'

import { prisma } from '@/lib/prisma'
import { GetUserResult } from '@/types/user'

export const updateActivate = async (userId: string, token: string): Promise<GetUserResult> => {
  try {
    const result = await prisma.$transaction(async (prisma) => {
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

      return user
    })

    return {
      user: result,
      success: true,
    }
  } catch (error) {
    console.error('[ERROR] updateActivate >>>', error)
    return {
      user: null,
      success: false,
    }
  }
}
