'use server'

import jwt from 'jsonwebtoken'

import { prisma } from '@/lib/prisma'
import { ActionResponse } from '@/types'
import { generateNanoId, createErrorResponse, createSuccessResponse } from '@/utils'
import { RegisterSchema, RegisterSchemaType } from '@/validations'
import { RESPONSE_MESSAGE } from '@/constants'

export const register = async (values: RegisterSchemaType): Promise<ActionResponse<string>> => {
  console.log('values:', values)

  try {
    const validatedFields = RegisterSchema.safeParse(values) // Tips: valuesがRegisterSchemaに適合しているかをチェックする

    // Tips: 入力された値が正しいかを success メソッドで判定し、正しくない場合はエラーメッセージを返す
    if (!validatedFields.success) {
      return createErrorResponse(RESPONSE_MESSAGE.BAD_REQUEST, 400)
    }

    const { email } = validatedFields.data

    const existingUser = await prisma.user.findUnique({
      where: { email },
    })

    // すでに登録されているユーザーが存在する場合
    if (existingUser) {
      return createErrorResponse(RESPONSE_MESSAGE.USER_EXISTS, 409)
    }

    // ユーザーの登録
    const createdUser = await prisma.user.create({
      data: {
        id: generateNanoId(10),
        email,
        name: '',
        avatarUrl: '/image/common/default-user.png',
        coverImage: '',
      },
    })

    if (!createdUser) {
      return createErrorResponse(RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR, 500)
    }

    // ActivateTokenテーブルのtokenを作成 -> payloadにemailの文字列を入れてJWTのtokenを作成
    const payload = { email }
    const token = jwt.sign(payload, process.env.JWT_SECRET as string)

    // アクティベートトークンの登録
    const createdToken = await prisma.activateToken.create({
      data: {
        userId: createdUser.id,
        token,
        expiredAt: new Date(Date.now() + 1000 * 60 * 60 * 24), // 24時間有効
      },
    })

    if (!createdToken) {
      return createErrorResponse(RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR, 500)
    }

    return createSuccessResponse(RESPONSE_MESSAGE.REGISTRATION_SUCCESS)
  } catch (error) {
    return createErrorResponse(RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR, 500)
  }
}
