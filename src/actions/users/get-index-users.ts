'use server'

import { FETCH_TOP_PAGE_USER_COUNT } from '@/constants'
import { prisma } from '@/lib/prisma'
import { CurrentUserType } from '@/types'

export const getIndexUsers = async (): Promise<{ users: CurrentUserType[]; count: number } | null> => {
  try {
    const users = await prisma.user.findMany({
      take: FETCH_TOP_PAGE_USER_COUNT,
      orderBy: {
        createdAt: 'desc',
      },
      include: {
        jobs: true,
        activeAreas: true,
      },
    })

    const count = await prisma.user.count()

    if (!users) {
      throw new Error('[getIndexUsers in users] Error: ユーザーの取得に失敗しました')
    }

    if (!count) {
      throw new Error('[getIndexUsers in users] Error: ユーザーの総数取得に失敗しました')
    }

    return {
      users,
      count,
    }
  } catch {
    return null
  }
}
