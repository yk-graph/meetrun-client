'use server'

import { MatchStatus } from '@prisma/client'

import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { ActionsReturnType } from '@/types'
import { MatchStatusEnum } from '@/enums'

interface UpdateMatchStatusProps {
  senderId: string
  receiverId: string
  status: MatchStatus
}

export const updateMatchStatus = async ({
  senderId,
  receiverId,
  status,
}: UpdateMatchStatusProps): Promise<ActionsReturnType> => {
  const session = await auth()

  if (!session) {
    return {
      success: false,
      message: 'ログインしてください',
    }
  }

  try {
    await prisma.match.updateMany({
      where: {
        senderId,
        receiverId,
      },
      data: {
        status,
        isRead: false,
      },
    })

    return {
      success: true,
      message: `リクエストのステータスを ${MatchStatusEnum[status]}中 に更新しました！`,
    }
  } catch (error) {
    return {
      success: false,
      message: 'エラーが発生しました。時間をおいて再度お試しください',
    }
  }
}
