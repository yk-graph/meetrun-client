'use server'

import jwt from 'jsonwebtoken'
import { hash } from 'bcryptjs'

import { prisma } from '@/lib/prisma'
import { ActionResponse } from '@/types'
import { generateNanoId, createErrorResponse, createSuccessResponse, convertCityCodesToActiveAreaData } from '@/utils'
import { RegisterSchema, RegisterSchemaType } from '@/validations'
import { RESPONSE_MESSAGE } from '@/constants'

export const register = async (values: RegisterSchemaType): Promise<ActionResponse<string>> => {
  try {
    const existingUser = await prisma.user.findUnique({
      where: { email: values.email },
    })

    // すでに登録されているユーザーが存在する場合
    if (existingUser) {
      return createErrorResponse(RESPONSE_MESSAGE.USER_EXISTS, 409)
    }

    // Tips: パスワードのハッシュ化
    const hashedPassword = await hash(values.password, 10)

    // 入力された活動エリアの市区町村コードをActiveAreaテーブルに適した形に変換
    const convertNumberCityCodes = values.activeAreaCityCodes.map(Number)
    const activeArea = convertCityCodesToActiveAreaData(convertNumberCityCodes)

    // ユーザーの登録
    const createdUser = await prisma.user.create({
      data: {
        id: generateNanoId(10),
        name: values.name,
        email: values.email,
        tel: values.tel,
        avatarUrl: values.avatarUrl || '/image/common/default-user.png',
        coverImage: '/image/cover/image-0.jpg',
        password: hashedPassword,
        requireMatching: values.requireMatching,
        activeAreas: {
          createMany: {
            data: activeArea.map((area) => ({
              cityCode: area.cityCode,
              prefectureCode: area.prefectureCode,
            })),
          },
        },
      },
    })

    if (!createdUser) {
      return createErrorResponse(RESPONSE_MESSAGE.USER_CREATE_FAILED, 400)
    }

    return createSuccessResponse(RESPONSE_MESSAGE.REGISTRATION_SUCCESS)
  } catch (error) {
    return createErrorResponse(RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR, 500)
  }
}
