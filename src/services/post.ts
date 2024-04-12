import { db } from '@/lib/db'
import { getJSTdate, getUTCdate } from '@/utils'

interface SearchParams {
  dateTerm?: 'today' | 'tomorrow' | 'week' | 'month' | 'all'
  statusTerm?: 'OPEN' | 'DONE' | 'CANCEL' | 'ALL'
}

// [Tips] デフォルト引数を使って引数が指定されなかった場合のデフォルト値を設定するテクニック -> `SearchParams = {}` でデフォルト値を設定できる
export const getAllPosts = async ({ dateTerm = 'all', statusTerm = 'ALL' }: SearchParams = {}) => {
  try {
    // UTC の現在の時刻
    const nowDate = getUTCdate('now')

    // UTC の当日の23時59分59秒
    const limitToday = getUTCdate('today')

    // UTC の翌日の23時59分59秒
    const limitTomorrow = getUTCdate('tomorrow')

    // UTC の1週間後の23時59分59秒
    const limitWeek = getUTCdate('week')

    // UTC の1ヶ月後の23時59分59秒
    const limitMonth = getUTCdate('month')

    const res = await db.post.findMany({
      where: {
        AND: [
          statusTerm === 'ALL' ? {} : { status: statusTerm },
          dateTerm === 'today' ? { startDate: { lte: limitToday }, limitDate: { gte: nowDate } } : {},
          dateTerm === 'tomorrow' ? { startDate: { lte: limitTomorrow }, limitDate: { gte: nowDate } } : {},
          dateTerm === 'week' ? { startDate: { lte: limitWeek }, limitDate: { gte: nowDate } } : {},
          dateTerm === 'month' ? { startDate: { lte: limitMonth }, limitDate: { gte: nowDate } } : {},
        ],
      },
      include: {
        user: true,
        postCategories: true,
        meets: {
          include: { user: true },
        },
      },
    })

    const posts = res.map((post) => ({
      ...post,
      startDate: getJSTdate(post.startDate),
      endDate: getJSTdate(post.endDate),
      limitDate: getJSTdate(post.limitDate),
      createdAt: getJSTdate(post.createdAt),
      updatedAt: getJSTdate(post.updatedAt),
      deletedAt: post.deletedAt ? getJSTdate(post.deletedAt) : null,
    }))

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
