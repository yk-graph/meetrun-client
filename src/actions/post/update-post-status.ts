'use server'

import * as z from 'zod'

import { auth } from '@/lib/auth'
import { db } from '@/lib/db'
import { PostStatusSchema } from '@/validations'

const updatePostStatus = async (values: z.infer<typeof PostStatusSchema>) => {
  const session = await auth()

  if (!session) {
    return { error: 'ログインしてください' }
  }

  const validatedFields = PostStatusSchema.safeParse(values)

  if (!validatedFields.success) {
    return { error: '入力された値が正しくありません' }
  }

  const { postId, status } = validatedFields.data

  try {
    await db.post.update({
      where: {
        id: postId,
        userId: session.user.id,
      },
      data: {
        status,
      },
    })

    return { success: '更新しました！' }
  } catch (error) {
    return { error: 'エラーが発生しました。時間をおいて再度お試しください' }
  }
}

export default updatePostStatus
