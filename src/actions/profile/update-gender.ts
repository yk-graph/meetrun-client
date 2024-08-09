'use server'

import * as z from 'zod'

import { Gender } from '@/enums'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { ActionsReturnType } from '@/types'
import { GenderSchema } from '@/validations'

export const updateGender = async (values: z.infer<typeof GenderSchema>): Promise<ActionsReturnType> => {
  const session = await auth()

  if (!session) {
    return {
      success: false,
      message: 'ログインしてください',
    }
  }

  const validatedFields = GenderSchema.safeParse(values)

  if (!validatedFields.success) {
    return {
      success: false,
      message: '入力された値が正しくありません',
    }
  }

  const { gender } = validatedFields.data

  try {
    await prisma.user.update({
      where: { id: session.user.id },
      data: {
        gender: gender ? Gender[gender as keyof typeof Gender] : null, // [Tips] Enumのkeyを指定してvalueを取得する方法 | keyof typeof とすることでkeyの値の型をEnumから定義する方法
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
