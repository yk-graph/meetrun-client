'use server'

import { prisma } from '@/lib/prisma'
import { ActionResponse, SelectOptionType } from '@/types'
import { createErrorResponse, createSuccessResponse } from '@/utils'

export const getStaffs = async (): Promise<ActionResponse<SelectOptionType[]>> => {
  try {
    const staffs = await prisma.staff.findMany({
      include: {
        user: true,
      },
    })

    if (!staffs) {
      return createErrorResponse('スタッフが見つかりませんでした', 404)
    }

    // Tips: new Mapを使って、重複を排除して返却値を形成する方法
    const staffUsers = Array.from(
      new Map(staffs.map((staff) => [staff.userId, { value: staff.userId, label: staff.user.name! }])).values(),
    )

    return createSuccessResponse(staffUsers)
  } catch (error) {
    console.error('[ERROR] getStaffs >>>', error)
    return createErrorResponse('エラーが発生しました。時間をおいて再度お試しください', 500)
  }
}
