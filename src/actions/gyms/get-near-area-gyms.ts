'use server'

import { prisma } from '@/lib/prisma'
import { CurrentUserType } from '@/types'

export const getNearAreaGyms = async (currentUser: CurrentUserType | null) => {
  const userActiveArea = currentUser?.activeAreas
  const activePrefectureQuery = userActiveArea?.map((area) => area.prefectureId)
  const activeCityQuery = userActiveArea?.map((area) => area.cityId)

  try {
    const gyms = await prisma.gym.findMany({
      take: 4,
      where: {
        cityId: {
          in: activeCityQuery,
        },
        prefectureId: {
          in: activeCityQuery ? undefined : activePrefectureQuery,
        },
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
