'use server'

import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { ActionsReturnType } from '@/types'
import { utcToJst } from '@/utils'

export const postContentEntry = async (contentId: string, contentDateId: number): Promise<ActionsReturnType> => {
  const session = await auth()

  if (!session) {
    return {
      success: false,
      message: 'ログインしてください',
    }
  }

  try {
    await prisma.contentEntry.create({
      data: {
        contentId,
        userId: session.user.id,
        contentDateId,
        entryAt: utcToJst(new Date()),
      },
    })

    return {
      success: true,
      message: 'エントリーしました！',
    }
  } catch (error) {
    return {
      success: false,
      message: 'エラーが発生しました。時間をおいて再度お試しください',
    }
  }
}
