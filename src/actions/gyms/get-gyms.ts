'use server'

import { Gym } from '@prisma/client'

import { FETCH_GYM_LIMIT } from '@/constants'
import { prisma } from '@/lib/prisma'

interface Params {
  params: {
    prefecture?: number[]
    city?: number[]
    keyword?: string
    page?: number
  }
}

export const getGyms = async ({ params }: Params): Promise<{ gymCount: number; gyms: Gym[] } | null> => {
  const { prefecture, city, keyword, page } = params

  const skip = page ? (page - 1) * FETCH_GYM_LIMIT : undefined // 指定した件数ごとにページネーションする

  const query = {
    where: {
      AND: [
        // ANDにすることで全ての条件を満たすジムを取得する
        { prefectureId: !!prefecture?.length ? { in: prefecture } : undefined },
        { cityId: !!city?.length ? { in: city } : undefined },
        {
          OR: [
            // ORにすることでいずれかの条件を満たすジムを取得する
            { name: { contains: keyword } },
            { location: { contains: keyword } },
            { access: { contains: keyword } },
          ],
        },
      ],
    },
  }

  try {
    const gymCount = await prisma.gym.count({ ...query })

    const gyms = await prisma.gym.findMany({
      ...query,
      take: FETCH_GYM_LIMIT, // 1ページに表示する件数の指定
      skip, // 何件目から取得するかの指定
    })

    return {
      gymCount,
      gyms,
    }
  } catch {
    return null
  }
}
