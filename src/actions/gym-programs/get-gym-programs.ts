'use server'

import { prisma } from '@/lib/prisma'
import { ActionResponse, RegularGymProgramResult, RequestGymProgramResult, SpotGymProgramResult } from '@/types'
import { createErrorResponse, createSuccessResponse } from '@/utils'

// ジムに紐づくレギュラープログラムの取得(gymId)
export const getRegularGymProgramsByGymId = async (
  gymId: string
): Promise<ActionResponse<RegularGymProgramResult[]>> => {
  try {
    const regularGymPrograms = await prisma.gymProgram.findMany({
      where: {
        gymId,
        program: {
          isPublished: true,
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
        gym: true,
      },
    })

    if (!regularGymPrograms.length) {
      return createErrorResponse('該当するプログラムはありません', 404)
    }

    return createSuccessResponse(regularGymPrograms)
  } catch (error) {
    console.error('[ERROR] getRegularGymProgramsByGymId >>>', error)
    return createErrorResponse('エラーが発生しました。時間をおいて再度お試しください', 500)
  }
}

// ジムに紐づくレギュラープログラムの取得(userId)
export const getRegularGymProgramsByUserId = async (
  userId: string
): Promise<ActionResponse<RegularGymProgramResult[]>> => {
  try {
    const regularGymPrograms = await prisma.gymProgram.findMany({
      where: {
        program: {
          creatorId: userId,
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
        gym: true,
      },
    })

    if (!regularGymPrograms.length) {
      return createErrorResponse('該当するプログラムはありません', 404)
    }

    return createSuccessResponse(regularGymPrograms)
  } catch (error) {
    console.error('[ERROR] getRegularGymProgramsByUserId >>>', error)
    return createErrorResponse('エラーが発生しました。時間をおいて再度お試しください', 500)
  }
}

// ジムに紐づくリクエストプログラムの取得(gymId)
export const getRequestGymProgramsByGymId = async (
  gymId: string
): Promise<ActionResponse<RequestGymProgramResult[]>> => {
  try {
    const requestGymPrograms = await prisma.gymProgram.findMany({
      where: {
        gymId,
        program: {
          isPublished: true,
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
        gym: true,
      },
    })

    if (!requestGymPrograms.length) {
      return createErrorResponse('該当するプログラムはありません', 404)
    }

    return createSuccessResponse(requestGymPrograms)
  } catch (error) {
    console.error('[ERROR] getRequestGymProgramsByGymId >>>', error)
    return createErrorResponse('エラーが発生しました。時間をおいて再度お試しください', 500)
  }
}

// ジムに紐づくリクエストプログラムの取得(userId)
export const getRequestGymProgramsByUserId = async (
  userId: string
): Promise<ActionResponse<RegularGymProgramResult[]>> => {
  try {
    const requestGymPrograms = await prisma.gymProgram.findMany({
      where: {
        program: {
          creatorId: userId,
          type: 'REQUEST',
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

    if (!requestGymPrograms.length) {
      return createErrorResponse('該当するプログラムはありません', 404)
    }

    return createSuccessResponse(requestGymPrograms)
  } catch (error) {
    console.error('[ERROR] getRequestGymProgramsByUserId >>>', error)
    return createErrorResponse('エラーが発生しました。時間をおいて再度お試しください', 500)
  }
}
