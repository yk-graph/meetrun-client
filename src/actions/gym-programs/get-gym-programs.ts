'use server'

import { prisma } from '@/lib/prisma'
import { ActionResponse, RegularGymProgramResult, RequestGymProgramResult } from '@/types'
import { createErrorResponse, createSuccessResponse } from '@/utils'

// ジムに紐づくレギュラープログラムの取得(gymId)
export const getGymProgramsByGymId = async (gymId: string): Promise<ActionResponse<RegularGymProgramResult[]>> => {
  try {
    const gymPrograms = await prisma.gymProgram.findMany({
      where: {
        gymId,
      },
      include: {
        program: {
          include: {
            creator: true,
            schedules: true,
            notes: true,
          },
        },
        gym: true,
      },
    })

    if (!gymPrograms.length) {
      return createErrorResponse('該当するプログラムはありません', 404)
    }

    return createSuccessResponse(gymPrograms)
  } catch (error) {
    console.error('[ERROR] getGymProgramsByGymId >>>', error)
    return createErrorResponse('エラーが発生しました。時間をおいて再度お試しください', 500)
  }
}

// ジムに紐づくレギュラープログラムの取得(userId)
export const getGymProgramsByUserId = async (userId: string): Promise<ActionResponse<RegularGymProgramResult[]>> => {
  try {
    const gymPrograms = await prisma.gymProgram.findMany({
      where: {
        program: {
          creatorId: userId,
        },
      },
      include: {
        program: {
          include: {
            creator: true,
            schedules: true,
            notes: true,
          },
        },
        gym: true,
      },
    })

    if (!gymPrograms.length) {
      return createErrorResponse('該当するプログラムはありません', 404)
    }

    return createSuccessResponse(gymPrograms)
  } catch (error) {
    console.error('[ERROR] getGymProgramsByUserId >>>', error)
    return createErrorResponse('エラーが発生しました。時間をおいて再度お試しください', 500)
  }
}
