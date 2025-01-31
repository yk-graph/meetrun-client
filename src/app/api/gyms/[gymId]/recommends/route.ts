export const dynamic = 'force-dynamic'

import { NextRequest, NextResponse } from 'next/server'

import { RESPONSE_MESSAGE } from '@/constants'
import { prisma } from '@/lib/prisma'

export async function GET(_: NextRequest, { params }: { params: { gymId: string } }) {
  try {
    const gymRecommends = await prisma.gymRecommend.findMany({
      where: {
        gymId: params.gymId,
      },
    })

    return NextResponse.json(gymRecommends)
  } catch (error) {
    console.error('[API ROUTE ERROR !! >>> GET /api/gyms/:gymId/recommends ]', error)
    return NextResponse.json({ error: RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR }, { status: 500 })
  }
}
