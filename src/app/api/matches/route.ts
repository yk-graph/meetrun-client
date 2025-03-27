export const dynamic = 'force-dynamic'

import { NextRequest, NextResponse } from 'next/server'

import { FETCH_MATCH_LIMIT, RESPONSE_MESSAGE } from '@/constants'
import { prisma } from '@/lib/prisma'

export async function GET(req: NextRequest) {
  try {
    const searchParams = req.nextUrl.searchParams
    const page = Number(searchParams.get('page'))
    const take = Number(searchParams.get('take')) || FETCH_MATCH_LIMIT // 1ページに表示する件数の指定
    const order =
      searchParams.get('order') === 'asc' || searchParams.get('order') === 'desc'
        ? (searchParams.get('order') as 'asc' | 'desc')
        : 'desc'
    const skip = page ? (page - 1) * FETCH_MATCH_LIMIT : undefined // 指定した件数ごとにページネーションする

    const matches = await prisma.match.findMany({
      take,
      orderBy: { createdAt: order },
    })

    return NextResponse.json(matches)
  } catch (error) {
    console.error('[API ROUTE ERROR !! >>> GET /api/matches ]', error)
    return NextResponse.json({ error: RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR }, { status: 500 })
  }
}
