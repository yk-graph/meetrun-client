'use server'

import { RESPONSE_MESSAGE } from '@/constants'
import { prisma } from '@/lib/prisma'
import { ActionResponse } from '@/types'
import { createErrorResponse, createSuccessResponse } from '@/utils'
import { type GymSchemaType } from '@/validations'

// Tips: Omitを使ってimageFile, selectUsers を省いた型を作成する
export const updateGym = async (values: GymSchemaType): Promise<ActionResponse<string>> => {
  try {
    const {
      id,
      name,
      tagline,
      imageUrl,
      currentImageUrl,
      info,
      prefectureCode,
      cityCode,
      lat,
      lng,
      metaTitle,
      metaDescription,
      staffs,
      stations,
    } = values

    let updateImageUrl: string
    if (!currentImageUrl) {
      return createErrorResponse(RESPONSE_MESSAGE.IMAGE_BAD_REQUEST, 400)
    } else if (!imageUrl) {
      updateImageUrl = currentImageUrl
    } else {
      updateImageUrl = imageUrl
    }

    // Tips: トランザクション処理を実行 | 複数のデータベース操作を一括で処理するための方法
    await prisma.$transaction(async (prisma) => {
      // 1. gymを更新する
      await prisma.gym.update({
        where: { id },
        data: {
          name,
          tagline,
          imageUrl: updateImageUrl,
          info,
          prefectureCode: Number(prefectureCode),
          cityCode: Number(cityCode),
          lat,
          lng,
          metaTitle,
          metaDescription,
        },
      })

      // 2. staffs情報を削除して再登録する
      await prisma.staff.deleteMany({
        where: { gymId: id },
      })
      await prisma.staff.createMany({
        data: staffs.map((staff) => ({
          gymId: id,
          userId: staff,
        })),
      })

      // 3. stations情報を削除して再登録する
      await prisma.gymStation.deleteMany({
        where: { gymId: id },
      })
      await prisma.gymStation.createMany({
        data: stations.map((station) => ({
          gymId: id,
          companyCode: Number(station.companyCode),
          lineCode: Number(station.lineCode),
          stationCode: Number(station.stationCode),
        })),
      })
    })

    return createSuccessResponse(RESPONSE_MESSAGE.GYM_UPDATE_SUCCESS, 201)
  } catch (error) {
    console.error('[ERROR] updateGym >>>', error)
    return createErrorResponse(RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR, 500)
  }
}
