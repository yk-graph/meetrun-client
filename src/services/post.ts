import { db } from '@/lib/db'

export const getAllPosts = async () => {
  try {
    const posts = await db.post.findMany({
      include: {
        user: true,
        postCategories: true,
      },
    })

    return posts
  } catch {
    return null
  }
}
