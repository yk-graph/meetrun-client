export const dynamic = 'force-dynamic'

import { NextRequest, NextResponse } from 'next/server'

import { RESPONSE_MESSAGE } from '@/constants'
import { prisma } from '@/lib/prisma'

export async function GET(req: NextRequest) {
  try {
    const fetchData = await prisma.gym.findMany({
      select: {
        id: true,
        imageUrl: true,
        location: true,
        lat: true,
        lng: true,
      },
    })

    const gymLocations = fetchData.map((gym) => ({
      id: gym.id,
      imageUrl: gym.imageUrl,
      location: gym.location,
      position: {
        lat: Number(gym.lat),
        lng: Number(gym.lng),
      },
    }))

    return NextResponse.json(gymLocations)
  } catch (error) {
    console.error('[API ROUTE ERROR !! >>> GET /api/locations ]', error)
    return NextResponse.json({ error: RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR }, { status: 500 })
  }
}
