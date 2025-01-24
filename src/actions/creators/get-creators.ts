'use server'

import { prisma } from '@/lib/prisma'
import { ActionResponse, SelectOptionType } from '@/types'
import { createErrorResponse, createSuccessResponse } from '@/utils'

export const getCreators = async (): Promise<ActionResponse<SelectOptionType[]>> => {
  try {
    const programs = await prisma.program.findMany({
      select: {
        creator: true,
      },
    })

    // Tips: new Mapを使って、重複を排除して返却値を形成する方法
    const creators = Array.from(
      new Map(
        programs.map((program) => [program.creator.id, { value: program.creator.id, label: program.creator.name! }]),
      ).values(),
    )

    if (!creators) {
      return createErrorResponse('提供者が見つかりませんでした', 404)
    }

    return createSuccessResponse(creators)
  } catch (error) {
    console.error('[ERROR] getCreators >>>', error)
    return createErrorResponse('エラーが発生しました。時間をおいて再度お試しください', 500)
  }
}
