'use server'

import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { ActionsReturnType } from '@/types'

export const deleteProgramEntry = async (programId: string): Promise<ActionsReturnType> => {
  const session = await auth()

  if (!session) {
    return {
      success: false,
      message: 'ログインしてください',
    }
  }

  try {
    const existingProgramEntry = await prisma.programEntry.findFirst({
      where: {
        programId,
        userId: session.user.id,
      },
    })

    if (!existingProgramEntry) {
      return {
        success: false,
        message: 'エントリーが見つかりません。お手数ですがMeetRun運営までお問い合わせください',
      }
    }

    await prisma.programEntry.delete({
      where: {
        id: existingProgramEntry.id,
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
