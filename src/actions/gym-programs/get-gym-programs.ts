'use server'

import { prisma } from '@/lib/prisma'

import { ActionResponse } from '@/types'
import { RegularGymProgramResult, RequestGymProgramResult, SpotGymProgramResult } from '@/types'
import { createErrorResponse, createSuccessResponse } from '@/utils'

// ジムに紐づくレギュラープログラムの取得
export const getRegularGymPrograms = async (gymId: string): Promise<ActionResponse<RegularGymProgramResult[]>> => {
  try {
    const regularGymPrograms = await prisma.gymProgram.findMany({
      where: {
        gymId,
        program: {
          type: 'REGULAR',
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
      },
    })

    if (regularGymPrograms.length === 0) {
      return createErrorResponse('該当するプログラムはありません', 404)
    }

    return createSuccessResponse(regularGymPrograms)
  } catch (error) {
    console.error('[ERROR] getRegularGymPrograms >>>', error)
    return createErrorResponse('エラーが発生しました。時間をおいて再度お試しください', 500)
  }
}

// ジムに紐づリクエストプログラムの取得
export const getRequestGymPrograms = async (gymId: string): Promise<ActionResponse<RequestGymProgramResult[]>> => {
  try {
    const requestGymPrograms = await prisma.gymProgram.findMany({
      where: {
        gymId,
        program: {
          type: 'REQUEST',
        },
      },
      include: {
        program: {
          include: {
            creator: true,
            notes: true,
          },
        },
      },
    })

    if (requestGymPrograms.length === 0) {
      return createErrorResponse('該当するプログラムはありません', 404)
    }

    return createSuccessResponse(requestGymPrograms)
  } catch (error) {
    console.error('[ERROR] getRequestGymPrograms >>>', error)
    return createErrorResponse('エラーが発生しました。時間をおいて再度お試しください', 500)
  }
}

// ジムに紐づくスポットプログラムとイベント情報の取得
export const getSpotGymPrograms = async (gymId: string): Promise<ActionResponse<SpotGymProgramResult[]>> => {
  try {
    const spotGymPrograms = await prisma.gymProgram.findMany({
      where: {
        gymId,
        program: {
          type: 'SPOT',
        },
      },
      include: {
        program: {
          include: {
            creator: true,
            notes: true,
          },
        },
        events: true,
      },
    })

    if (spotGymPrograms.length === 0) {
      return createErrorResponse('該当するプログラムはありません', 404)
    }

    return createSuccessResponse(spotGymPrograms)
  } catch (error) {
    console.error('[ERROR] getspotGymPrograms >>>', error)
    return createErrorResponse('エラーが発生しました。時間をおいて再度お試しください', 500)
  }
}
