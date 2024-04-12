'use server'

import { auth } from '@/lib/auth'
import { db } from '@/lib/db'

const updateMeetStatusToCancel = async (postId: string) => {
  const session = await auth()

  if (!session) {
    return { error: 'ログインしてください' }
  }

  // [Tips] サーバー側での日本時間取得方法
  const nowDate = new Date()
  const offset = 9 * 60 * 60 * 1000 // JST +9:00
  const jaDate = new Date(nowDate.getTime() + offset)

  try {
    await db.meet.update({
      where: {
        // [Tips] 中間テーブルに対しての操作は、`postId_userId`のように`_`で繋げる
        postId_userId: {
          postId,
          userId: session.user.id,
        },
      },
      data: {
        status: 'CANCEL',
        cancelAt: jaDate,
      },
    })

    return { success: '更新しました！' }
  } catch (error) {
    return { error: 'エラーが発生しました。時間をおいて再度お試しください' }
  }
}

export default updateMeetStatusToCancel
