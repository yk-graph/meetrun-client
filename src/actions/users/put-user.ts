'use server'

import { RESPONSE_MESSAGE } from '@/constants'
import { prisma } from '@/lib/prisma'
import { convertCityCodesToActiveAreaData, createErrorResponse, createSuccessResponse } from '@/utils'
import { type UpdateUserSchemaType } from '@/validations'

export const updateUser = async (values: Omit<UpdateUserSchemaType, 'imageFile'>) => {
  try {
    const {
      id,
      name,
      avatarUrl,
      coverImage,
      gender,
      age,
      job,
      activeAreaCityCodes,
      profile,
      company,
      position,
      requireMatching,
    } = values

    // 入力された活動エリアの市区町村コードをActiveAreaテーブルに適した形に変換
    const activeArea = convertCityCodesToActiveAreaData(activeAreaCityCodes)

    await prisma.$transaction(async (prisma) => {
      // ユーザー情報を更新
      await prisma.user.update({
        where: { id },
        data: {
          name,
          avatarUrl,
          coverImage,
          gender,
          age,
          job,
          profile,
          company,
          position,
          requireMatching,
        },
      })

      // ユーザーの活動エリアを更新
      await prisma.activeArea.deleteMany({
        where: { userId: id },
      })

      // ユーザーの活動エリアを更新
      await prisma.activeArea.createMany({
        data: activeArea.map((area) => ({
          userId: id,
          cityCode: area.cityCode,
          prefectureCode: area.prefectureCode,
        })),
      })
    })

    return createSuccessResponse(RESPONSE_MESSAGE.USER_UPDATE_SUCCESS, 201)
  } catch (error) {
    console.error('[ERROR] updateUser >>>', error)
    return createErrorResponse(RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR, 500)
  }
}
