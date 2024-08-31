'use server'

import { Gym } from '@prisma/client'

import { FETCH_TOP_PAGE_GYM_COUNT } from '@/constants'
import { prisma } from '@/lib/prisma'
import { CurrentUserType } from '@/types'

export const getNearAreaGyms = async (
  currentUser: CurrentUserType | null
): Promise<{ gyms: Gym[]; count: number } | null> => {
  const userActiveArea = currentUser?.activeAreas
  const activeCityQuery = userActiveArea?.map((area) => area.cityId) || []

  const DEFAULT_PREFECTURE = [13] // 東京都

  try {
    const gyms = await prisma.gym.findMany({
      take: FETCH_TOP_PAGE_GYM_COUNT,
      where: {
        OR: [
          {
            cityId: { in: activeCityQuery },
          },
          {
            prefectureId: { in: !!activeCityQuery.length ? [] : DEFAULT_PREFECTURE },
          },
        ],
      },
      orderBy: {
        createdAt: 'desc',
      },
    })

    const count = await prisma.gym.count()

    if (!gyms) {
      throw new Error('[getNearAreaGyms in gyms] Error: ジムの取得に失敗しました')
    }

    if (!count) {
      throw new Error('[getNearAreaGyms in gyms] Error: ジムの総数取得に失敗しました')
    }

    return {
      gyms,
      count,
    }
  } catch {
    return null
  }
}
