import { db } from '@/lib/db'

export const getAllPosts = async () => {
  try {
    const posts = await db.post.findMany({
      include: {
        user: true,
        postCategories: true,
        meets: true,
      },
    })

    return posts
  } catch {
    return null
  }
}

export const getEntryPostsByUser = async (userId: string) => {
  try {
    const posts = await db.post.findMany({
      where: { meets: { some: { userId } } },
      include: {
        user: true,
        postCategories: true,
        meets: true,
      },
    })

    return posts
  } catch {
    return null
  }
}
