'use server'

import * as z from 'zod'

import { auth } from '@/lib/auth'
import { db } from '@/lib/db'
import { AgeSchema } from '@/validations'

const updateAge = async (values: z.infer<typeof AgeSchema>) => {
  const session = await auth()

  if (!session) {
    return { error: 'ログインしてください' }
  }

  const validatedFields = AgeSchema.safeParse(values)

  if (!validatedFields.success) {
    return { error: '入力された値が正しくありません' }
  }

  // RadioBoxのUIを採用した影響でvalueに入る値がstringになるため、number型に変換する
  const age = Number(validatedFields.data.age)

  try {
    await db.user.update({
      where: { id: session.user.id },
      data: {
        age,
      },
    })

    return { success: '更新しました！' }
  } catch (error) {
    return { error: 'エラーが発生しました。時間をおいて再度お試しください' }
  }
}

export default updateAge
