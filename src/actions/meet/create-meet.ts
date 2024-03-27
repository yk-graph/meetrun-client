'use server'

import { Post } from '@prisma/client'

import { auth } from '@/lib/auth'
import { db } from '@/lib/db'

interface MeetData {
  userId: string
  postId: string
}

const createMeet = async ({ userId, postId }: MeetData) => {
  const session = await auth()

  if (!session) {
    return { error: 'ログインしてください' }
  }

  try {
    const meet = await db.meet.create({
      data: {
        userId,
        postId,
      },
    })

    if (!meet) {
      throw new Error()
    }

    return { success: 'エントリーしました！' }
  } catch (error) {
    return { error: '投稿に失敗しました。時間をおいて再度お試しください' }
  }
}

export default createMeet
