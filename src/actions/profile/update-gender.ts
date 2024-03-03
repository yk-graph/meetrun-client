'use server'

import * as z from 'zod'

import { auth } from '@/lib/auth'
import { db } from '@/lib/db'
import { GenderSchema } from '@/validations'

const updateGender = async (values: z.infer<typeof GenderSchema>) => {
  const session = await auth()

  if (!session) {
    return { error: 'ログインしてください' }
  }

  const validatedFields = GenderSchema.safeParse(values)

  if (!validatedFields.success) {
    return { error: '入力された値が正しくありません' }
  }

  // RadioBoxのUIを採用した影響でvalueに入る値がstringになるため、number型に変換する
  const gender = Number(validatedFields.data.gender)

  try {
    await db.user.update({
      where: { id: session.user.id },
      data: {
        gender,
      },
    })

    return { success: '更新しました！' }
  } catch (error) {
    return { error: 'エラーが発生しました。時間をおいて再度お試しください' }
  }
}

export default updateGender
