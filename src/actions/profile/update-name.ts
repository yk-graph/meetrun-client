'use server'

import * as z from 'zod'

import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { ActionsReturnType } from '@/types'
import { NameSchema } from '@/validations'

export const updateName = async (values: z.infer<typeof NameSchema>): Promise<ActionsReturnType> => {
  const session = await auth()

  if (!session) {
    return {
      success: false,
      message: 'ログインしてください',
    }
  }

  const validatedFields = NameSchema.safeParse(values)

  if (!validatedFields.success) {
    return {
      success: false,
      message: '入力された値が正しくありません',
    }
  }

  const { name } = validatedFields.data

  try {
    await prisma.user.update({
      where: { id: session.user.id },
      data: {
        name,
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
