'use server'

import { RESPONSE_MESSAGE } from '@/constants'
import { prisma } from '@/lib/prisma'
import { ActionResponse } from '@/types'
import { createErrorResponse, createSuccessResponse, generateNanoId } from '@/utils'
import { type GymSchemaType } from '@/validations'

// Tips: Omitを使ってimageFileを省いた型を作成する
export const createGym = async (values: Omit<GymSchemaType, 'imageFile'>): Promise<ActionResponse<string>> => {
  try {
    const {
      name,
      tagline,
      imageUrl,
      access,
      prefectureCode,
      cityCode,
      lat,
      lng,
      metaTitle,
      metaDescription,
      staffs,
      stations,
    } = values

    if (!imageUrl || imageUrl === undefined || imageUrl === '') {
      return createErrorResponse(RESPONSE_MESSAGE.IMAGE_NOT_FOUND, 400)
    }

    const gym = await prisma.gym.create({
      data: {
        id: generateNanoId(),
        name,
        tagline,
        imageUrl,
        access,
        prefectureCode: Number(prefectureCode),
        cityCode: Number(cityCode),
        lat,
        lng,
        metaTitle,
        metaDescription,
        staffs: {
          createMany: {
            data: staffs.map((staff) => ({
              userId: staff,
            })),
          },
        },
        stations: {
          createMany: {
            data: stations.map((station) => ({
              lineCode: Number(station.lineCode),
              stationCode: Number(station.stationCode),
            })),
          },
        },
      },
    })

    return createSuccessResponse(gym.id, 201)
  } catch (error) {
    console.error('[ERROR] createGym >>>', error)
    return createErrorResponse(RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR, 500)
  }
}
