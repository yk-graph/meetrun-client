'use server'

import { prisma } from '@/lib/prisma'
import { ActionResponse, GetProgramsResult } from '@/types'
import { createErrorResponse, createSuccessResponse } from '@/utils'

export const getPrograms = async (): Promise<ActionResponse<GetProgramsResult[]>> => {
  try {
    const programs = await prisma.program.findMany({
      include: {
        creator: true,
        notes: true,
        gymPrograms: {
          include: {
            gym: true,
          },
        },
      },
    })

    if (!programs) {
      return createErrorResponse('該当するプログラムはありません', 404)
    }

    return createSuccessResponse(programs)
  } catch (error) {
    console.error('[ERROR] getPrograms >>>', error)
    return createErrorResponse('エラーが発生しました。時間をおいて再度お試しください', 500)
  }
}
