export const dynamic = 'force-dynamic'

import { NextRequest, NextResponse } from 'next/server'

import { RESPONSE_MESSAGE } from '@/constants'
import { prisma } from '@/lib/prisma'

export async function GET(_: NextRequest, { params }: { params: { gymId: string } }) {
  try {
    const gyms = await prisma.gym.findUnique({
      where: {
        id: params.gymId,
      },
      include: {
        staffs: {
          include: {
            user: true,
          },
        },
        programs: true,
        stations: true,
      },
    })

    if (!gyms) {
      return NextResponse.json({ error: RESPONSE_MESSAGE.GYM_NOT_FOUND }, { status: 404 })
    }

    return NextResponse.json(gyms)
  } catch (error) {
    console.error('[API ROUTE ERROR !! >>> GET /api/gyms/:gymId ]', error)
    return NextResponse.json({ error: RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR }, { status: 500 })
  }
}
