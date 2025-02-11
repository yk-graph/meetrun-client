'use server'

import jwt from 'jsonwebtoken'

import { RESPONSE_MESSAGE } from '@/constants'
import { prisma } from '@/lib/prisma'
import { ActionResponse } from '@/types'
import { createErrorResponse, createSuccessResponse } from '@/utils'
import { PasswordForgetSchemaType } from '@/validations'

export const createPasswordResetToken = async (values: PasswordForgetSchemaType): Promise<ActionResponse<string>> => {
  try {
    const existingUser = await prisma.user.findUnique({
      where: { email: values.email },
    })

    // ユーザーが存在しない場合
    if (!existingUser) {
      return createErrorResponse(RESPONSE_MESSAGE.USER_NOT_FOUND, 404)
    }

    // ActivateTokenテーブルのtokenを作成 -> payloadにemailの文字列を入れてJWTのtokenを作成
    const payload = { email: values.email }
    const token = jwt.sign(payload, process.env.JWT_SECRET as string)

    // ActivateTokenテーブルにtokenを保存
    const createdToken = await prisma.passwordResetToken.create({
      data: {
        token,
        userId: existingUser.id,
        expiredAt: new Date(Date.now() + 1000 * 60 * 60 * 24), // 24時間有効
      },
    })

    if (!createdToken) {
      return createErrorResponse(RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR, 500)
    }

    return createSuccessResponse(createdToken.token)
  } catch (error) {
    console.error('[ERROR] createPasswordResetToken >>>', error)
    return createErrorResponse(RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR, 500)
  }
}
