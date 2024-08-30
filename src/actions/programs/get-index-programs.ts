'use server'

import { prisma } from '@/lib/prisma'
import { FetchIndexProgram } from '@/types'
import { utcToJst } from '@/utils'

const FETCH_INDEX_PROGRAMS_COUNT = 8 // トップページに表示するプログラムの数
const FETCH_LIMIT_LATER_DATE = 30 // 指定日数以内のプログラムを取得する

export const getIndexPrograms = async (): Promise<FetchIndexProgram[] | null> => {
  try {
    const programs = await prisma.program.findMany({
      take: FETCH_INDEX_PROGRAMS_COUNT,
      where: {
        status: 'OPEN',
        // limitDateの日程が現在の日付より後のもの
        limitDate: {
          gte: utcToJst(new Date()),
        },
        // startDateの日程が現在の日付より指定日以内のものを取得
        startDate: {
          lte: utcToJst(new Date(new Date().setDate(new Date().getDate() + FETCH_LIMIT_LATER_DATE))),
        },
      },
      include: {
        user: true,
      },
    })

    if (!programs) {
      throw new Error('[getIndexPrograms in programs] Error: プログラムの取得に失敗しました')
    }

    return programs
  } catch {
    return null
  }
}
