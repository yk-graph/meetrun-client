'use server'

import * as z from 'zod'

import { auth } from '@/lib/auth'
import { db } from '@/lib/db'
import { CoverImageSchema } from '@/validations'

const updateCoverImage = async (values: z.infer<typeof CoverImageSchema>) => {
  const session = await auth()

  if (!session) {
    return { error: 'ログインしてください' }
  }

  const validatedFields = CoverImageSchema.safeParse(values)

  if (!validatedFields.success) {
    return { error: '入力された値が正しくありません' }
  }

  const { coverImage } = validatedFields.data

  try {
    await db.user.update({
      where: { id: session.user.id },
      data: {
        coverImage,
      },
    })

    return { success: '更新しました！' }
  } catch (error) {
    return { error: 'エラーが発生しました。時間をおいて再度お試しください' }
  }
}

export default updateCoverImage
