'use server'

import { FETCH_PROGRAM_LIMIT } from '@/constants'
import { prisma } from '@/lib/prisma'
import { FetchIndexProgramType } from '@/types'

interface Params {
  params: {
    prefecture?: number[]
    city?: number[]
    keyword?: string
    page?: number
  }
}

export const getPrograms = async ({
  params,
}: Params): Promise<{ programs: FetchIndexProgramType[]; count: number } | null> => {
  const { prefecture, city, keyword, page } = params

  const skip = page ? (page - 1) * FETCH_PROGRAM_LIMIT : undefined // 指定した件数ごとにページネーションする

  const query = {
    where: {
      AND: [
        // ANDにすることで全ての条件を満たすジムを取得する
        { prefectureId: !!prefecture?.length ? { in: prefecture } : undefined },
        { cityId: !!city?.length ? { in: city } : undefined },
        {
          OR: [
            // ORにすることでいずれかの条件を満たすジムを取得する
            { title: { contains: keyword } },
            { location: { contains: keyword } },
            { access: { contains: keyword } },
          ],
        },
      ],
    },
  }

  try {
    const count = await prisma.program.count({ ...query })

    const programs = await prisma.program.findMany({
      ...query,
      take: FETCH_PROGRAM_LIMIT, // 1ページに表示する件数の指定
      skip, // 何件目から取得するかの指定
      include: {
        creator: true,
      },
    })

    return {
      programs,
      count,
    }
  } catch {
    return null
  }
}
