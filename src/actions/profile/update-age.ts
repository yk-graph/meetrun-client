'use server'

import * as z from 'zod'

import { Age } from '@/enums'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { ActionsReturnType } from '@/types'
import { AgeSchema } from '@/validations'

export const updateAge = async (values: z.infer<typeof AgeSchema>): Promise<ActionsReturnType> => {
  const session = await auth()

  if (!session) {
    return {
      success: false,
      message: 'ログインしてください',
    }
  }

  const validatedFields = AgeSchema.safeParse(values)

  if (!validatedFields.success) {
    return {
      success: false,
      message: '入力された値が正しくありません',
    }
  }

  const { age } = validatedFields.data

  try {
    await prisma.user.update({
      where: { id: session.user.id },
      data: {
        age: age ? Age[age as keyof typeof Age] : null,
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
