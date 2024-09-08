'use server'

import { FETCH_LIMIT_LATER_DATE, FETCH_TOP_PAGE_PROGRAM_COUNT } from '@/constants'
import { prisma } from '@/lib/prisma'
import { FetchIndexProgram } from '@/types'
import { utcToJst } from '@/utils'

export const getIndexPrograms = async (): Promise<{ programs: FetchIndexProgram[]; count: number } | null> => {
  try {
    const fetchedPrograms = await prisma.program.findMany({
      take: FETCH_TOP_PAGE_PROGRAM_COUNT,
      where: {
        status: 'OPEN',
        // limitDateの日程が現在の日付より後のもの
        // limitDate: {
        //   gte: utcToJst(new Date()),
        // },
        // startDateの日程が現在の日付より指定日以内のものを取得
        // startDate: {
        //   lte: utcToJst(new Date(new Date().setDate(new Date().getDate() + FETCH_LIMIT_LATER_DATE))),
        // },
      },
      include: {
        dates: true,
        user: true,
      },
    })

    const count = await prisma.program.count({
      where: {
        status: 'OPEN',
      },
    })

    if (!fetchedPrograms) {
      throw new Error('[getIndexPrograms in programs] Error: プログラムの取得に失敗しました')
    }

    if (!count) {
      throw new Error('[getIndexPrograms in programs] Error: プログラムの総数取得に失敗しました')
    }

    const programs = fetchedPrograms.map((program) => {
      // limitDateの日程が現在の日付より後のプログラム実施日があるかどうか
      const hasImplementProgramDate = !!program.dates.length && program.dates[0].limitDate >= utcToJst(new Date())

      if (!hasImplementProgramDate) {
        return {
          ...program,
          startDate: null,
          endDate: null,
        }
      }

      return {
        ...program,
        startDate: program.dates[0].startDate,
        endDate: program.dates[0].endDate,
      }
    })

    return {
      programs,
      count,
    }
  } catch {
    return null
  }
}
