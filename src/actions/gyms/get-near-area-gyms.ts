'use server'

import { prisma } from '@/lib/prisma'
import { CurrentUserType } from '@/types'

export const getNearAreaGyms = async (currentUser: CurrentUserType | null) => {
  const userActiveArea = currentUser?.activeAreas
  const activeCityQuery = userActiveArea?.map((area) => area.cityId) || []

  const DEFAULT_PREFECTURE = [13] // 東京都

  try {
    const gyms = await prisma.gym.findMany({
      take: 4,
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

    return gyms
  } catch {
    return null
  }
}
