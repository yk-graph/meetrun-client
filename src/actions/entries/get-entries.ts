'use server'

import { prisma } from '@/lib/prisma'
import { ActionResponse, EntryResult } from '@/types'
import { createErrorResponse, createSuccessResponse } from '@/utils'

export const getEntriesByUserId = async (userId: string): Promise<ActionResponse<EntryResult[]>> => {
  try {
    const entries = await prisma.entry.findMany({
      where: {
        userId,
        event: {
          status: 'OPEN',
        },
      },
      include: {
        event: {
          include: {
            gymProgram: {
              include: {
                gym: true,
                program: {
                  include: {
                    creator: true,
                    notes: true,
                  },
                },
              },
            },
          },
        },
      },
      orderBy: {
        event: {
          startAt: 'asc',
        },
      },
    })

    if (!entries.length) {
      return createErrorResponse('該当するエントリーはありません', 404)
    }

    return createSuccessResponse(entries)
  } catch (error) {
    console.error('[ERROR] getEntriesByUserId >>>', error)
    return createErrorResponse('エラーが発生しました。時間をおいて再度お試しください', 500)
  }
}
