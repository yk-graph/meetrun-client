'use server'

import { auth } from '@/lib/auth'
import { ActionResponse } from '@/types'
import { createErrorResponse, createSuccessResponse } from '@/utils'

export const getIsAdmin = async (): Promise<ActionResponse<string>> => {
  try {
    const session = await auth()
    const userRole = session?.user?.role

    if (userRole !== 'ADMIN') {
      return createErrorResponse('管理者権限がありません', 403)
    }

    return createSuccessResponse('ユーザーの権限を確認しました')
  } catch (error) {
    console.error('[ERROR] isAdmin >>>', error)
    return createErrorResponse('エラーが発生しました。時間をおいて再度お試しください', 500)
  }
}
