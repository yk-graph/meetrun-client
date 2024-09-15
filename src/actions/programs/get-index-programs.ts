'use server'

import { FETCH_TOP_PAGE_PROGRAM_COUNT } from '@/constants'
import { prisma } from '@/lib/prisma'
import { FetchIndexProgramType } from '@/types'

export const getIndexPrograms = async (): Promise<{ programs: FetchIndexProgramType[]; count: number } | null> => {
  try {
    const programs = await prisma.program.findMany({
      take: FETCH_TOP_PAGE_PROGRAM_COUNT,
      where: {
        status: 'OPEN',
      },
      include: {
        creator: true,
      },
    })

    const count = await prisma.program.count({
      where: {
        status: 'OPEN',
      },
    })

    if (!programs) {
      throw new Error('[getIndexPrograms in programs] Error: プログラムの取得に失敗しました')
    }

    if (!count) {
      throw new Error('[getIndexPrograms in programs] Error: プログラムの総数取得に失敗しました')
    }

    return {
      programs,
      count,
    }
  } catch {
    return null
  }
}
