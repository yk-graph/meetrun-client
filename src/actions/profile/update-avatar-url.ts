'use server'

import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { ActionsReturnType } from '@/types'

export const updateAvatarUrl = async (avatarUrl: string | null): Promise<ActionsReturnType> => {
  const session = await auth()

  if (!session) {
    return {
      success: false,
      message: 'ログインしてください',
    }
  }

  try {
    await prisma.user.update({
      where: { id: session.user.id },
      data: {
        avatarUrl,
      },
    })

    return {
      success: true,
      message: '更新しました！',
    }
  } catch (error) {
    return {
      success: false,
      message: 'エラーが発生しました。時間をおいて再度お試しください',
    }
  }
}
