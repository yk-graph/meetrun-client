'use server'

import { hash } from 'bcryptjs'

import { RESPONSE_MESSAGE } from '@/constants'
import { prisma } from '@/lib/prisma'
import { ActionResponse } from '@/types'
import { convertCityCodesToActiveAreaData, createErrorResponse, createSuccessResponse, generateNanoId } from '@/utils'
import { type UserSchemaType } from '@/validations'

export const createUser = async (values: UserSchemaType): Promise<ActionResponse<string>> => {
  try {
    const existingUser = await prisma.user.findFirst({
      where: {
        OR: [{ email: values.email }, { tel: values.tel }],
      },
    })

    // すでに登録されているユーザーが存在する場合
    if (existingUser) {
      return createErrorResponse(RESPONSE_MESSAGE.USER_EXISTS, 409)
    }

    // ユーザー作成時のパスワードは【password】 この文字列をハッシュ化
    const hashedPassword = await hash('password', 10)

    // avatarUrl が存在しない場合はエラーを返す
    const avatarUrl = values.avatarUrl
    if (!avatarUrl || avatarUrl === undefined || avatarUrl === '') {
      return createErrorResponse(RESPONSE_MESSAGE.IMAGE_BAD_REQUEST, 400)
    }

    // 入力された活動エリアの市区町村コードをActiveAreaテーブルに適した形に変換
    const convertNumberCityCodes = values.activeAreaCityCodes.map(Number)
    const activeArea = convertCityCodesToActiveAreaData(convertNumberCityCodes)

    // Tips: トランザクション処理を実行 | 複数のデータベース操作を一括で処理するための方法
    const createdUser = await prisma.user.create({
      data: {
        id: generateNanoId(10),
        password: hashedPassword,
        name: values.name,
        email: values.email,
        tel: values.tel,
        role: values.role,
        avatarUrl,
        coverImage: values.coverImage,
        gender: values.gender,
        age: values.age,
        job: values.job,
        profile: values.profile,
        message: values.message,
        company: values.company,
        position: values.position,
        travel: values.travel ? values.travel.split(/\s+/).join(', ') : undefined, // 空白文字をカンマ区切りに変換
        sport: values.sport ? values.sport.split(/\s+/).join(', ') : undefined, // 空白文字をカンマ区切りに変換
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

    return createSuccessResponse(RESPONSE_MESSAGE.USER_CREATE_SUCCESS, 201)
  } catch (error) {
    console.error('[ERROR] createUser >>>', error)
    return createErrorResponse(RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR, 500)
  }
}
