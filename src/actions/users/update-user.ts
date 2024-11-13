'use server'

import { User } from '@prisma/client'
import { hash } from 'bcryptjs'

import { ActionResponse } from '@/types'
import { createErrorResponse, createSuccessResponse } from '@/utils'
import { BasicUserSchema, BasicUserSchemaType } from '@/validations'
import { prisma } from '@/lib/prisma'
import { RESPONSE_MESSAGE } from '@/constants'

export const updateBasicUserData = async (
  userId: string,
  values: BasicUserSchemaType
): Promise<ActionResponse<User>> => {
  try {
    const validatedFields = BasicUserSchema.safeParse(values)

    // サーバーサイド側でエラーを検知してメッセージを返す処理
    if (!validatedFields.success) {
      return createErrorResponse('入力内容が正しくありません', 400)
    }

    const { email, name, password, confirmPassword, gender, age, job } = validatedFields.data

    if (password !== confirmPassword) {
      return createErrorResponse('パスワードが一致しません', 400)
    }

    // Tips: パスワードのハッシュ化
    const hashedPassword = await hash(password, 10)

    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: {
        email,
        name,
        password: hashedPassword,
        gender,
        age,
        job,
      },
    })

    return createSuccessResponse(updatedUser, 201)
  } catch (error) {
    console.log('[ERROR] PUT user/[userId]/route.ts >>> ', error)
    return createErrorResponse(RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR, 500)
  }
}
