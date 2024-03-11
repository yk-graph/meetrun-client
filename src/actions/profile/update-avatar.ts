'use server'

import { auth } from '@/lib/auth'
import { db } from '@/lib/db'

// フォームから受け取るimageUrlの値はバリデーションを行わないため、SafeParseは使用しない
const updateAvatar = async (imageUrl: string | null) => {
  const session = await auth()

  if (!session) {
    return { error: 'ログインしてください' }
  }

  try {
    await db.user.update({
      where: { id: session.user.id },
      data: {
        avatar: imageUrl,
      },
    })

    return { success: '更新しました！' }
  } catch (error) {
    return { error: 'エラーが発生しました。時間をおいて再度お試しください' }
  }
}

export default updateAvatar
