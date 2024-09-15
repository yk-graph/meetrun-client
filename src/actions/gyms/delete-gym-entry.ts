'use server'

import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { ActionsReturnType } from '@/types'

export const deleteGymEntry = async (gymId: string): Promise<ActionsReturnType> => {
  const session = await auth()

  if (!session) {
    return {
      success: false,
      message: 'ログインしてください',
    }
  }

  try {
    const existingGymEntry = await prisma.gymEntry.findFirst({
      where: {
        gymId,
        userId: session.user.id,
      },
    })

    if (!existingGymEntry) {
      return {
        success: false,
        message: 'エントリーが見つかりません。お手数ですがMeetRun運営までお問い合わせください',
      }
    }

    await prisma.gymEntry.delete({
      where: {
        id: existingGymEntry.id,
      },
    })

    return {
      success: true,
      message: 'エントリーをキャンセルしました',
    }
  } catch (error) {
    return {
      success: false,
      message: 'エラーが発生しました。時間をおいて再度お試しください',
    }
  }
}
