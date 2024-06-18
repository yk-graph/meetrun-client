'use server'

import { Post } from '@prisma/client'

import { auth } from '@/lib/auth'
import { db } from '@/lib/db'

interface UpdateData {
  updateData: Pick<Post, 'id' | 'title' | 'place' | 'status' | 'startDate' | 'endDate' | 'limitDate'>
}

const updatePost = async ({ updateData }: UpdateData) => {
  const session = await auth()

  if (!session) {
    return { error: 'ログインしてください' }
  }

  try {
    const post = await db.post.update({
      where: { id: updateData.id },
      data: {
        ...updateData,
      },
    })

    if (!post) {
      throw new Error()
    }

    return { success: '更新しました！' }
  } catch (error) {
    return { error: '更新に失敗しました。時間をおいて再度お試しください' }
  }
}

export default updatePost
