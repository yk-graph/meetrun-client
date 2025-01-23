'use server'

import { Gym } from '@prisma/client'

import { FETCH_GYM_LIMIT } from '@/constants'
import { prisma } from '@/lib/prisma'
import { ActionResponse, GetGymLocationsResult, GetGymResult } from '@/types'
import { GymIndexSearchParams, GymIndexWithStaffs } from '@/types/gym'
import { convertPrefectureCodeToName, createErrorResponse, createSuccessResponse } from '@/utils'

export const getGyms = async ({
  searchParams,
}: GymIndexSearchParams): Promise<ActionResponse<GymIndexWithStaffs[]>> => {
  // eslint-disable-next-line prefer-const
  let { prefectureCode, cityCodes, programIds, staffIds, keyword, page } = searchParams

  if (typeof cityCodes === 'string') {
    cityCodes = [cityCodes]
  }

  const skip = page ? (Number(page) - 1) * FETCH_GYM_LIMIT : undefined // 指定した件数ごとにページネーションする

  const query = {
    where: {
      prefectureCode: prefectureCode ? prefectureCode : undefined,
      cityCode: cityCodes ? { in: cityCodes } : undefined,
      gymPrograms: programIds ? { some: { programId: { in: programIds } } } : undefined,
      staffs: staffIds ? { some: { userId: { in: staffIds } } } : undefined,
      OR: [
        { name: { contains: keyword || '' } },
        { tagline: { contains: keyword || '' } },
        { access: { contains: keyword || '' } },
        { location: { contains: keyword || '' } },
      ],
    },
  }

  try {
    const gyms = await prisma.gym.findMany({
      ...query,
      skip,
      take: FETCH_GYM_LIMIT,
      include: {
        staffs: {
          include: {
            user: true,
          },
        },
      },
    })

    return createSuccessResponse(gyms)
  } catch (error) {
    console.error('[ERROR] getGyms >>>', error)
    return createErrorResponse('エラーが発生しました。時間をおいて再度お試しください', 500)
  }
}

export const getGymLocations = async (): Promise<GetGymLocationsResult> => {
  try {
    const gyms = await prisma.gym.findMany({
      select: {
        id: true,
        name: true,
        coverImage: true,
        lat: true,
        lng: true,
      },
    })

    return {
      success: true,
      data: gyms.map((gym) => ({
        id: gym.id,
        name: gym.name,
        coverImage: gym.coverImage,
        position: {
          lat: Number(gym.lat),
          lng: Number(gym.lng),
        },
      })),
    }
  } catch (error) {
    console.error('[ERROR] getGymLocations >>>', error)
    return {
      success: false,
      data: [],
    }
  }
}

export const getGymById = async (id: string): Promise<ActionResponse<GetGymResult>> => {
  try {
    const gym = await prisma.gym.findUnique({
      where: { id },
      include: {
        gymPrograms: true,
        staffs: {
          include: {
            user: true,
          },
        },
      },
    })

    if (!gym) {
      return createErrorResponse('ジムが見つかりませんでした', 404)
    }

    return createSuccessResponse(gym)
  } catch (error) {
    console.error('[ERROR] getGymById >>>', error)
    return createErrorResponse('エラーが発生しました。時間をおいて再度お試しください', 500)
  }
}

export const getNearbyGyms = async (lat: number, lng: number, gymId: string): Promise<ActionResponse<Gym[]>> => {
  try {
    const gyms = await prisma.gym.findMany({
      where: {
        lat: {
          gt: lat - 0.015,
          lt: lat + 0.015,
        },
        lng: {
          gt: lng - 0.015,
          lt: lng + 0.015,
        },
      },
    })

    // 自分のジムを除外
    const filteredGyms = gyms.filter((gym) => gym.id !== gymId)

    return createSuccessResponse(filteredGyms)
  } catch (error) {
    console.error('[ERROR] getNearbyGyms >>>', error)
    return createErrorResponse('エラーが発生しました。時間をおいて再度お試しください', 500)
  }
}

export const getGymByCityCode = async (cityCode: string): Promise<ActionResponse<Gym[]>> => {
  try {
    const gyms = await prisma.gym.findMany({
      where: {
        cityCode,
      },
    })

    return createSuccessResponse(gyms)
  } catch (error) {
    console.error('[ERROR] getGymByCityCode >>>', error)
    return createErrorResponse('エラーが発生しました。時間をおいて再度お試しください', 500)
  }
}

export const getGymCounts = async (): Promise<ActionResponse<{ name: string; fileName: string; count: number }[]>> => {
  try {
    const gymPrefectureCode = await prisma.gym.findMany().then((res) =>
      res.map((gym) => ({
        prefectureCode: gym.prefectureCode,
      })),
    )

    // Tips: new Set() で重複を削除する方法 | Tips: スプレッド構文で配列を展開する方法 | Tips: tsconfig.json で target を esnext にするとスプレッド構文が使える
    const prefectureCodes = [...new Set(gymPrefectureCode.map((gym) => gym.prefectureCode))]

    const gymPrefectureCounts = prefectureCodes.map((prefectureCode) => ({
      name: convertPrefectureCodeToName(prefectureCode)!,
      fileName: `prefecture-image-${prefectureCode}.jpg`,
      count: gymPrefectureCode.filter((gym) => gym.prefectureCode === prefectureCode).length,
    }))

    return createSuccessResponse(gymPrefectureCounts, 200)
  } catch (error) {
    console.error('[ERROR] getGymCounts >>>', error)
    return createErrorResponse('エラーが発生しました。時間をおいて再度お試しください', 500)
  }
}

export const getAllGymIds = async (): Promise<{ id: string }[] | null> => {
  try {
    const gymIds = await prisma.gym.findMany({
      select: {
        id: true,
      },
    })

    return gymIds
  } catch {
    return null
  }
}
