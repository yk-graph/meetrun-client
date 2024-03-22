import { db } from '@/lib/db'

export const getAllPosts = async () => {
  try {
    const posts = await db.post.findMany()

    return posts
  } catch {
    return null
  }
}
