'use server'

import { Gym } from '@prisma/client'

import { prisma } from '@/lib/prisma'
import { ActionResponse, GetGymLocationsResult, GetGymResult } from '@/types'
import { createErrorResponse, createSuccessResponse } from '@/utils'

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
        gymStaffs: {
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
