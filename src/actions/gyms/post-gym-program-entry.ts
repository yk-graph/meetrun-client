'use server'

import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { ActionsReturnType } from '@/types'
import { utcToJst } from '@/utils'

export const postGymProgramEntry = async (gymId: string): Promise<ActionsReturnType> => {
  const session = await auth()

  if (!session) {
    return {
      success: false,
      message: 'ログインしてください',
    }
  }

  try {
    const existingEntry = await prisma.gymProgramEntry.findFirst({
      where: {
        gymId,
        userId: session.user.id,
        status: 'PENDING',
      },
    })

    if (existingEntry && existingEntry.status === 'PENDING') {
      console.log('既にリクエスト済みです。運営者からの連絡をお待ち下さい')

      return {
        success: false,
        message: '既にリクエスト済みです。運営者からの連絡をお待ち下さい',
      }
    }

    await prisma.gymProgramEntry.create({
      data: {
        gymId,
        userId: session.user.id,
        createdAt: utcToJst(new Date()),
      },
    })

    return {
      success: true,
      message: 'リクエスト送りました！運営者からの連絡をお待ち下さい！',
    }
  } catch (error) {
    return {
      success: false,
      message: 'エラーが発生しました。時間をおいて再度お試しください',
    }
  }
}
