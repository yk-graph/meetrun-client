import { db } from '@/lib/db'

export const getMeetByUserId = async (userId: string) => {
  try {
    const meets = await db.meet.findMany({
      where: { userId },
      include: { user: true },
    })

    return meets
  } catch {
    return null
  }
}

export const getMeetByPostId = async (postId: string) => {
  try {
    const meets = await db.meet.findMany({
      where: { postId },
      include: { user: true },
    })

    return meets
  } catch {
    return null
  }
}
