'use server'

import { hash } from 'bcryptjs'

import { RESPONSE_MESSAGE } from '@/constants'
import { prisma } from '@/lib/prisma'
import { ActionResponse } from '@/types'
import { createErrorResponse, createSuccessResponse } from '@/utils'
import { PasswordResetSchemaType } from '@/validations'

export const updatePassword = async ({
  ...values
}: PasswordResetSchemaType & { userId: string }): Promise<ActionResponse<string>> => {
  try {
    // Tips: パスワードのハッシュ化
    const hashedPassword = await hash(values.password, 10)

    // ユーザーのパスワードを更新
    await prisma.user.update({
      where: {
        id: values.userId,
      },
      data: {
        password: hashedPassword,
      },
    })

    return createSuccessResponse(RESPONSE_MESSAGE.PASSWORD_RESET_SUCCESS)
  } catch (error) {
    return createErrorResponse(RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR, 500)
  }
}
