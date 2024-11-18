'use server'

import { prisma } from '@/lib/prisma'
import { GetGymLocationsResult } from '@/types/gym'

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
        location: {
          lat: gym.lat,
          lng: gym.lng,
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
