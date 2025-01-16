'use server'

import { Program } from '@prisma/client'

import { prisma } from '@/lib/prisma'
import { ActionResponse, GetProgramsResult, GymProgramResult } from '@/types'
import { createErrorResponse, createSuccessResponse } from '@/utils'

export const getProgram = async (programId: string): Promise<ActionResponse<GymProgramResult>> => {
  try {
    const program = await prisma.gymProgram.findFirst({
      where: {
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
        events: true,
      },
    })

    if (!program) {
      return createErrorResponse('該当するプログラムはありません', 404)
    }

    return createSuccessResponse(program)
  } catch (error) {
    console.error('[ERROR] getProgram >>>', error)
    return createErrorResponse('エラーが発生しました。時間をおいて再度お試しください', 500)
  }
}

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

export const getProgramsByCreator = async (creatorId: string): Promise<ActionResponse<GetProgramsResult[]>> => {
  try {
    const programs = await prisma.program.findMany({
      where: {
        creatorId,
      },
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
    console.error('[ERROR] getProgramsByCreator >>>', error)
    return createErrorResponse('エラーが発生しました。時間をおいて再度お試しください', 500)
  }
}

export const getProgramsByGym = async (gymId: string): Promise<ActionResponse<Program[]>> => {
  try {
    const programs = await prisma.program.findMany({
      where: {
        gymPrograms: {
          some: {
            gymId,
          },
        },
      },
    })

    if (!programs) {
      return createErrorResponse('該当するプログラムはありません', 404)
    }

    return createSuccessResponse(programs)
  } catch (error) {
    console.error('[ERROR] getProgramsByGym >>>', error)
    return createErrorResponse('エラーが発生しました。時間をおいて再度お試しください', 500)
  }
}
