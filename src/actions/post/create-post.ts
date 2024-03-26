'use server'

import { Post } from '@prisma/client'

import { auth } from '@/lib/auth'
import { db } from '@/lib/db'

interface PostData {
  postData: Omit<Post, 'userId' | 'createdAt' | 'updatedAt' | 'description' | 'image' | 'status' | 'deletedAt'>
  postCategories: number[]
}

const createPost = async ({ postData, postCategories }: PostData) => {
  const session = await auth()

  if (!session) {
    return { error: 'ログインしてください' }
  }

  try {
    const post = await db.post.create({
      data: {
        ...postData,
        userId: session.user.id,
      },
    })

    const category = await db.postCategory.createMany({
      data: postCategories.map((categoryId) => {
        return {
          postId: post.id,
          categoryId,
        }
      }),
    })

    if (!post || !category) {
      throw new Error()
    }

    return { success: '投稿しました！' }
  } catch (error) {
    return { error: '投稿に失敗しました。時間をおいて再度お試しください' }
  }
}

export default createPost
