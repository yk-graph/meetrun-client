'use server'

import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { FetchMatchStatusType } from '@/types'

export const getMatchStatus = async (targetUserId: string): Promise<FetchMatchStatusType | null> => {
  const session = await auth()

  // セッションがない場合はnullを返す
  if (!session) {
    return null
  }

  // UI側で制御しているため、自分自身にリクエストを送ることはできない
  if (session.user.id === targetUserId) {
    return null
  }

  try {
    // 既にリクエストを送っているかどうかを確認
    const existingMatchRequest = await prisma.match.findFirst({
      where: {
        OR: [
          {
            senderId: session.user.id,
            receiverId: targetUserId,
          },
          {
            senderId: targetUserId,
            receiverId: session.user.id,
          },
        ],
      },
    })

    // リクエストが存在しない場合はnullを返す
    if (!existingMatchRequest) {
      return 'NOREQUEST'
    }

    return existingMatchRequest.status
  } catch (error) {
    return null
  }
}
