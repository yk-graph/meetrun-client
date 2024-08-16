'use server'

import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { ActionsReturnType } from '@/types'
import { utcToJst } from '@/utils'

export const deleteContentEntry = async (contentId: string, contentDateId: number): Promise<ActionsReturnType> => {
  const session = await auth()

  if (!session) {
    return {
      success: false,
      message: 'ログインしてください',
    }
  }

  try {
    await prisma.contentEntry.deleteMany({
      where: {
        contentId,
        contentDateId,
        userId: session.user.id,
      },
    })

    return {
      success: true,
      message: 'キャンセルしました！',
    }
  } catch (error) {
    return {
      success: false,
      message: 'エラーが発生しました。時間をおいて再度お試しください',
    }
  }
}
