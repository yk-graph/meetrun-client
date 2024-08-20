'use server'

import { FETCH_USER_LIMIT } from '@/constants'
import { prisma } from '@/lib/prisma'
import { FetchUserType } from '@/types'

interface Params {
  params: {
    gender?: number[]
    age?: number[]
    job?: number[]
    prefecture?: number[]
    city?: number[]
    keyword?: string
    page?: number
  }
}

export const getUsers = async ({ params }: Params): Promise<{ userCount: number; users: FetchUserType[] } | null> => {
  const { gender, age, job, prefecture, city, keyword, page } = params

  const skip = page ? (page - 1) * FETCH_USER_LIMIT : undefined // 指定した件数ごとにページネーションする

  const query = {
    where: {
      AND: [
        // ANDにすることで全ての条件を満たすユーザーを取得する
        {
          gender: !!gender?.length ? { in: gender } : undefined, // パラメータの値がある場合のみ検索条件に追加し、ない場合はundefinedにすることで条件を追加しない
        },
        {
          age: !!age?.length ? { in: age } : undefined,
        },
        {
          jobs: !!job?.length ? { some: { jobId: { in: job } } } : undefined, // someにすることでいずれかの条件を満たすユーザーを取得する
        },
        {
          activeAreas: !!prefecture?.length ? { some: { prefectureId: { in: prefecture } } } : undefined,
        },
        {
          activeAreas: !!city?.length ? { some: { cityId: { in: city } } } : undefined,
        },
        {
          OR: [
            // ORにすることでいずれかの条件を満たすユーザーを取得する
            {
              name: { contains: keyword },
            },
            {
              profile: { contains: keyword },
            },
          ],
        },
      ],
    },
  }

  try {
    const userCount = await prisma.user.count({ ...query })

    const users = await prisma.user.findMany({
      ...query,
      take: FETCH_USER_LIMIT, // 1ページに表示する件数の指定
      skip, // 何件目から取得するかの指定
      include: {
        activeAreas: true,
        jobs: true,
      },
    })

    return {
      userCount,
      users,
    }
  } catch {
    return null
  }
}
