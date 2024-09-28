'use server'

import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { ActionsReturnType } from '@/types'
import { formatJstDate } from '@/utils'

export const postMatchRequest = async (targetUserId: string): Promise<ActionsReturnType> => {
  const session = await auth()

  if (!session) {
    return {
      success: false,
      message: 'ログインしてください',
    }
  }

  if (session.user.id === targetUserId) {
    return {
      success: false,
      message: '自分自身にリクエストを送ることはできません',
    }
  }

  try {
    // 現在リクエストを送っているかどうかを確認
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

    if (existingMatchRequest && existingMatchRequest.status === 'PENDING') {
      return {
        success: false,
        message: '現在リクエスト中です',
      }
    }

    if (existingMatchRequest && existingMatchRequest.status === 'APPROVED') {
      return {
        success: false,
        message: 'すでにマッチング済みです。メッセージで連絡を取りましょう！',
      }
    }

    if (existingMatchRequest && existingMatchRequest.status === 'REJECTED') {
      return {
        success: false,
        message: 'リクエストが拒否されました',
      }
    }

    await prisma.match.createMany({
      data: {
        senderId: session.user.id,
        receiverId: targetUserId,
        createdAt: formatJstDate(new Date()),
      },
    })

    return {
      success: true,
      message: 'リクエストを送信しました！',
    }
  } catch (error) {
    return {
      success: false,
      message: 'エラーが発生しました。時間をおいて再度お試しください',
    }
  }
}
