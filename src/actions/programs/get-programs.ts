'use server'

import { prisma } from '@/lib/prisma'
import { ActionResponse } from '@/types'

export const getProgramIds = async (): Promise<ActionResponse<string[]>> => {
  try {
    const programs = await prisma.program.findMany({
      select: {
        id: true,
      },
    })

    return {
      success: true,
      data: programs.map((program) => program.id),
      statusCode: 200,
    }
  } catch (error) {
    console.error('[ERROR] getProgramIds >>>', error)
    return {
      success: false,
      error: 'データの取得に失敗しました',
      statusCode: 500,
    }
  }
}
