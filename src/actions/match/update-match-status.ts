'use server'

import { MatchStatus } from '@prisma/client'

import { MatchStatusEnum } from '@/enums'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { ActionsReturnType } from '@/types'
import { utcToJst } from '@/utils'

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

  let returnMessage: string
  if (status === 'APPROVED') {
    returnMessage = 'リクエストのステータスを 承認済み に更新しました！'
  } else if (status === 'REJECTED') {
    returnMessage = 'リクエストのステータスを 承認保留中 に更新しました！'
  } else {
    returnMessage = 'リクエストのステータスを更新しました！'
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
        approvedAt: status === 'APPROVED' ? utcToJst(new Date()) : null,
      },
    })

    return {
      success: true,
      message: returnMessage,
    }
  } catch (error) {
    return {
      success: false,
      message: 'エラーが発生しました。時間をおいて再度お試しください',
    }
  }
}
