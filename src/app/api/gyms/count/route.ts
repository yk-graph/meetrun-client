export const dynamic = 'force-dynamic'

import { NextRequest, NextResponse } from 'next/server'

import { RESPONSE_MESSAGE } from '@/constants'
import { prisma } from '@/lib/prisma'

export async function GET(req: NextRequest) {
  try {
    const gymCounts = await prisma.gym.count()

    return NextResponse.json(gymCounts)
  } catch (error) {
    console.error('[API ROUTE ERROR !! >>> GET /api/gyms/count ]', error)
    return NextResponse.json({ error: RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR }, { status: 500 })
  }
}
