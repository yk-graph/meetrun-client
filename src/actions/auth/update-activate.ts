'use server'

import { prisma } from '@/lib/prisma'

export const updateActivate = async (userId: string, token: string) => {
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
  } catch (error) {
    console.error('[ERROR] updateActivate >>>', error)
    return null
  }
}
