'use server'

import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { ActionsReturnType } from '@/types'
import { formatJstDate } from '@/utils'

export const postProgramEntry = async (programId: string): Promise<ActionsReturnType> => {
  const session = await auth()

  if (!session) {
    return {
      success: false,
      message: 'ログインしてください',
    }
  }

  try {
    const existingEntry = await prisma.programEntry.findFirst({
      where: {
        programId,
        userId: session.user.id,
        status: 'PENDING',
      },
    })

    if (existingEntry && existingEntry.status === 'PENDING') {
      return {
        success: false,
        message: '既に参加リクエスト中です。運営者からの連絡をお待ち下さい',
      }
    }

    const res = await prisma.programEntry.create({
      data: {
        programId,
        userId: session.user.id,
        createdAt: formatJstDate(new Date()),
        chatRoomUrl: 'https://www.facebook.com/groups/287124343237661',
      },
    })

    return {
      success: true,
      message: 'リクエスト送りました！運営者からの連絡をお待ち下さい！',
      result: res.id.toString(),
    }
  } catch (error) {
    return {
      success: false,
      message: 'エラーが発生しました。時間をおいて再度お試しください',
    }
  }
}
