'use server'

import { prisma } from '@/lib/prisma'
import { ActionResponse, GymProgramResult } from '@/types'
import { createErrorResponse, createSuccessResponse } from '@/utils'

// ジムプログラムの取得
export const getGymProgram = async (gymId: string, programId: string): Promise<ActionResponse<GymProgramResult>> => {
  try {
    const gymProgram = await prisma.gymProgram.findFirst({
      where: {
        gymId,
        programId,
      },
      include: {
        program: {
          include: {
            creator: true,
            notes: true,
          },
        },
        gym: true,
        events: {
          orderBy: {
            startAt: 'asc',
          },
        },
      },
    })

    if (!gymProgram) {
      return createErrorResponse('該当するプログラムはありません', 404)
    }

    return createSuccessResponse(gymProgram)
  } catch (error) {
    console.error('[ERROR] getGymProgram >>>', error)
    return createErrorResponse('エラーが発生しました。時間をおいて再度お試しください', 500)
  }
}

// ジムに紐づくレギュラープログラムの取得(gymId)
export const getGymProgramsByGymId = async (gymId: string): Promise<ActionResponse<GymProgramResult[]>> => {
  try {
    const gymPrograms = await prisma.gymProgram.findMany({
      where: {
        gymId,
      },
      include: {
        program: {
          include: {
            creator: true,
            notes: true,
          },
        },
        gym: true,
        events: true,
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
export const getGymProgramsByUserId = async (userId: string): Promise<ActionResponse<GymProgramResult[]>> => {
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
            notes: true,
          },
        },
        gym: true,
        events: true,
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

export const getAllGymProgramIds = async (): Promise<{ gymId: string; programId: string }[] | null> => {
  try {
    const gymPrograms = await prisma.gymProgram.findMany({
      select: {
        gymId: true,
        programId: true,
      },
    })

    return gymPrograms
  } catch {
    return null
  }
}
