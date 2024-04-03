import { db } from '@/lib/db'

export const getAllPosts = async () => {
  try {
    const posts = await db.post.findMany({
      include: {
        user: true,
        postCategories: true,
        meets: {
          include: { user: true },
        },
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
        meets: {
          include: { user: true },
        },
      },
    })

    return posts
  } catch {
    return null
  }
}

export const getPostById = async (id: string) => {
  try {
    const post = await db.post.findUnique({
      where: { id },
      include: {
        user: true,
        postCategories: true,
        meets: {
          include: { user: true },
        },
      },
    })

    if (!post) {
      throw new Error('投稿が見つかりませんでした')
    }

    return post
  } catch {
    throw new Error('投稿が見つかりませんでした')
  }
}
