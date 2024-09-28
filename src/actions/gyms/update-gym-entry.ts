'use server'

import * as z from 'zod'

import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { ActionsReturnType } from '@/types'
import { formatJstDate } from '@/utils'
import { AdminEntryGymSchema } from '@/validations'

export const updateGymEntry = async (
  id: number,
  values: z.infer<typeof AdminEntryGymSchema>
): Promise<ActionsReturnType> => {
  const session = await auth()

  if (!session) {
    return {
      success: false,
      message: 'ログインしてください',
    }
  }

  const isAdmin = session.user.role === 'ADMIN'

  if (!isAdmin) {
    return {
      success: false,
      message: '管理者権限がありません',
    }
  }

  const validatedFields = AdminEntryGymSchema.safeParse(values)

  if (!validatedFields.success) {
    return {
      success: false,
      message: '入力された値が正しくありません',
    }
  }

  const { status, startDate } = validatedFields.data

  try {
    const existingGymEntry = await prisma.gymEntry.findUnique({
      where: { id },
    })

    if (!existingGymEntry) {
      return {
        success: false,
        message: '該当のジムが存在しません',
      }
    }

    await prisma.gymEntry.update({
      where: { id },
      data: {
        status,
        startDate: startDate ? formatJstDate(startDate) : null,
      },
    })

    return {
      success: true,
      message: 'ステータスを更新しました！',
    }
  } catch (error) {
    return {
      success: false,
      message: 'エラーが発生しました。時間をおいて再度お試しください',
    }
  }
}
