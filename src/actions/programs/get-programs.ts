'use server'

import { Program } from '@prisma/client'

import { prisma } from '@/lib/prisma'
import {
  ActionResponse,
  GetProgramIndexResult,
  GetProgramsResult,
  GymProgramResult,
  ProgramIndexSearchParams,
} from '@/types'
import { createErrorResponse, createSuccessResponse } from '@/utils'
import { FETCH_PROGRAM_LIMIT } from '@/constants'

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

// Adminで表示するプログラム一覧を取得する
export const getIndexPrograms = async ({
  ...props
}: ProgramIndexSearchParams): Promise<ActionResponse<GetProgramIndexResult[]>> => {
  try {
    const { creatorId, keyword, category, page } = props

    const skip = page ? (Number(page) - 1) * FETCH_PROGRAM_LIMIT : undefined // 指定した件数ごとにページネーションする

    const query = {
      where: {
        creatorId: creatorId ? creatorId : undefined,
        category: category ? category : undefined,
        OR: [
          { title: { contains: keyword || '' } },
          { description: { contains: keyword || '' } },
          { message: { contains: keyword || '' } },
        ],
      },
    }

    const programs = await prisma.program.findMany({
      ...query,
      skip,
      take: FETCH_PROGRAM_LIMIT,
      include: {
        creator: true,
      },
    })

    if (!programs) {
      return createErrorResponse('該当するプログラムはありません', 404)
    }

    return createSuccessResponse(programs)
  } catch (error) {
    console.error('[ERROR] getIndexPrograms >>>', error)
    return createErrorResponse('エラーが発生しました。時間をおいて再度お試しください', 500)
  }
}
