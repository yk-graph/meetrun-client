'use server'

import { RESPONSE_MESSAGE } from '@/constants'
import { prisma } from '@/lib/prisma'
import { ActionResponse } from '@/types'
import { createErrorResponse, createSuccessResponse, generateNanoId } from '@/utils'

export const duplicateGym = async (id: string): Promise<ActionResponse<string>> => {
  try {
    const existingGym = await prisma.gym.findUnique({
      where: { id },
      include: {
        staffs: true,
        stations: true,
        recommends: true,
      },
    })

    if (!existingGym) {
      return createErrorResponse(RESPONSE_MESSAGE.GYM_NOT_FOUND, 404)
    }

    const newGymId = generateNanoId()

    const duplicatedGym = await prisma.gym.create({
      data: {
        id: newGymId,
        name: `コピー!! ${existingGym.name}`,
        subName: existingGym.subName,
        tagline: existingGym.tagline,
        imageUrl: existingGym.imageUrl,
        info: existingGym.info,
        location: existingGym.location,
        prefectureCode: existingGym.prefectureCode,
        cityCode: existingGym.cityCode,
        lat: existingGym.lat,
        lng: existingGym.lng,
        locatinLink: existingGym.locatinLink,
        snsLink: existingGym.snsLink,
        externalLink: existingGym.externalLink,
        metaTitle: existingGym.metaTitle,
        metaDescription: existingGym.metaDescription,
        staffs: {
          createMany: {
            data: existingGym.staffs.map((staff) => ({
              userId: staff.userId,
            })),
          },
        },
        stations: {
          createMany: {
            data: existingGym.stations.map((station) => ({
              companyCode: station.companyCode,
              lineCode: station.lineCode,
              stationCode: station.stationCode,
            })),
          },
        },
        recommends: {
          createMany: {
            data: existingGym.recommends.map((recommend) => ({
              title: recommend.title,
              body: recommend.body,
              imageUrl: recommend.imageUrl,
            })),
          },
        },
      },
    })

    return createSuccessResponse(duplicatedGym.id, 201)
  } catch (error) {
    console.error('[ERROR] duplicateGym >>>', error)
    return createErrorResponse(RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR, 500)
  }
}
