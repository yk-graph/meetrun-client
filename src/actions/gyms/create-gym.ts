'use server'

import { RESPONSE_MESSAGE } from '@/constants'
import { prisma } from '@/lib/prisma'
import { ActionResponse } from '@/types'
import { createErrorResponse, createSuccessResponse, generateNanoId } from '@/utils'
import { type GymSchemaType } from '@/validations'

export const createGym = async (values: GymSchemaType): Promise<ActionResponse<string>> => {
  console.log('values >>>>>>>>>>>>>>>>', values)

  try {
    // imageUrl が存在しない場合はエラーを返す
    const imageUrl = values.imageUrl
    if (!imageUrl || imageUrl === undefined || imageUrl === '') {
      return createErrorResponse(RESPONSE_MESSAGE.IMAGE_BAD_REQUEST, 400)
    }
    // recommendのimageUrlが存在しない場合はエラーを返す
    const hasRecommendImage = values.recommends.map((recommend) => recommend.imageUrl).some((imageUrl) => !!imageUrl)
    if (!!values.recommends.length && !hasRecommendImage) {
      return createErrorResponse(RESPONSE_MESSAGE.IMAGE_BAD_REQUEST, 400)
    }

    const gym = await prisma.gym.create({
      data: {
        id: generateNanoId(),
        name: values.name,
        tagline: values.tagline,
        imageUrl,
        info: values.info,
        prefectureCode: Number(values.prefectureCode),
        cityCode: Number(values.cityCode),
        lat: values.lat,
        lng: values.lng,
        metaTitle: values.metaTitle,
        metaDescription: values.metaDescription,
        staffs: {
          createMany: {
            data: values.staffs.map((staff) => ({
              userId: staff,
            })),
          },
        },
        stations: {
          createMany: {
            data: values.stations.map((station) => ({
              companyCode: Number(station.companyCode),
              lineCode: Number(station.lineCode),
              stationCode: Number(station.stationCode),
            })),
          },
        },
        recommends: {
          createMany: {
            data: values.recommends.map((recommend) => ({
              title: recommend.title,
              body: recommend.body,
              imageUrl: recommend.imageUrl as string,
            })),
          },
        },
      },
    })

    return createSuccessResponse(RESPONSE_MESSAGE.GYM_CREATE_SUCCESS, 201)
  } catch (error) {
    console.error('[ERROR] createGym >>>', error)
    return createErrorResponse(RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR, 500)
  }
}
