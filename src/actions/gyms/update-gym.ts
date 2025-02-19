'use server'

import { RESPONSE_MESSAGE } from '@/constants'
import { prisma } from '@/lib/prisma'
import { ActionResponse } from '@/types'
import { createErrorResponse, createSuccessResponse } from '@/utils'
import { type GymSchemaType } from '@/validations'

export const updateGym = async (values: GymSchemaType): Promise<ActionResponse<string>> => {
  try {
    // imageUrl が存在しない場合はエラーを返す
    let updateImageUrl: string
    if (!values.currentImageUrl) {
      return createErrorResponse(RESPONSE_MESSAGE.IMAGE_BAD_REQUEST, 400)
    } else if (!values.imageUrl) {
      updateImageUrl = values.currentImageUrl
    } else {
      updateImageUrl = values.imageUrl
    }

    // Tips: トランザクション処理を実行 | 複数のデータベース操作を一括で処理するための方法
    await prisma.$transaction(async (prisma) => {
      // 1. gymを更新する
      await prisma.gym.update({
        where: { id: values.id },
        data: {
          name: values.name,
          subName: values.subName,
          tagline: values.tagline,
          imageUrl: updateImageUrl,
          info: values.info,
          location: values.location,
          prefectureCode: Number(values.prefectureCode),
          cityCode: Number(values.cityCode),
          lat: values.lat,
          lng: values.lng,
          locatinLink: values.locatinLink,
          snsLink: values.snsLink,
          externalLink: values.externalLink,
          metaTitle: values.metaTitle,
          metaDescription: values.metaDescription,
        },
      })

      // 2. staffs情報を削除して再登録する
      await prisma.staff.deleteMany({
        where: { gymId: values.id },
      })
      await prisma.staff.createMany({
        data: values.staffs.map((staff) => ({
          gymId: values.id,
          userId: staff,
        })),
      })

      // 3. stations情報を削除して再登録する
      await prisma.gymStation.deleteMany({
        where: { gymId: values.id },
      })
      await prisma.gymStation.createMany({
        data: values.stations.map((station) => ({
          gymId: values.id,
          companyCode: Number(station.companyCode),
          lineCode: Number(station.lineCode),
          stationCode: Number(station.stationCode),
        })),
      })

      // 4. recommends情報を削除して再登録する
      if (!values.recommends.length) return // recommendsが存在しない場合は処理をスキップ | recommendsの登録なしを許容しているため
      await prisma.gymRecommend.deleteMany({
        where: { gymId: values.id },
      })
      await prisma.gymRecommend.createMany({
        data: values.recommends.map((recommend) => ({
          gymId: values.id,
          title: recommend.title,
          body: recommend.body,
          imageUrl: recommend.imageUrl || recommend.currentImageUrl || '',
        })),
      })
    })

    return createSuccessResponse(RESPONSE_MESSAGE.GYM_UPDATE_SUCCESS, 201)
  } catch (error) {
    console.error('[ERROR] updateGym >>>', error)
    return createErrorResponse(RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR, 500)
  }
}
