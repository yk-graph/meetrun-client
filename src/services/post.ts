import { db } from '@/lib/db'
import { getUTCdate } from '@/utils'

interface SearchParams {
  dateTerm?: 'afterNow' | 'today' | 'tomorrow' | 'week' | 'month' | 'all'
  statusTerm?: 'OPEN' | 'DONE' | 'CANCEL' | 'ALL'
  date?: string
  pref?: number
  city?: number
}

// [Tips] デフォルト引数を使って引数が指定されなかった場合のデフォルト値を設定するテクニック -> `SearchParams = {}` でデフォルト値を設定できる
export const getAllPosts = async ({
  dateTerm = 'afterNow',
  statusTerm = 'ALL',
  date,
  pref,
  city,
}: SearchParams = {}) => {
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

    // UTC の指定日時
    const targetStartDate = date ? new Date(date) : undefined
    targetStartDate?.setHours(0, 0, 0, 0)

    const targetEndDate = date ? new Date(date) : undefined
    targetEndDate?.setHours(23, 59, 59, 999)

    const query = {
      AND: [
        statusTerm === 'ALL' ? {} : { status: statusTerm },
        dateTerm === 'all' ? {} : {},
        dateTerm === 'afterNow' ? { limitDate: { gte: nowDate } } : {},
        dateTerm === 'today' ? { startDate: { lte: limitToday }, limitDate: { gte: nowDate } } : {},
        dateTerm === 'tomorrow' ? { startDate: { lte: limitTomorrow }, limitDate: { gte: nowDate } } : {},
        dateTerm === 'week' ? { startDate: { lte: limitWeek }, limitDate: { gte: nowDate } } : {},
        dateTerm === 'month' ? { startDate: { lte: limitMonth }, limitDate: { gte: nowDate } } : {},
        date ? { startDate: { lte: targetEndDate }, limitDate: { gte: targetStartDate } } : {},
        pref ? { prefectureId: Number(pref) } : {},
        city ? { cityId: Number(city) } : {},
      ],
    }

    const posts = await db.post.findMany({
      where: {
        ...query,
      },
      orderBy: { startDate: 'asc' },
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
