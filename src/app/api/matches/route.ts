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

    const matchResult = await Promise.all(
      matches.map(async (match) => {
        const user = await prisma.user.findUnique({
          where: { id: match.userId },
          select: { id: true, name: true, avatarUrl: true },
        })
        const target = await prisma.user.findUnique({
          where: { id: match.targetId },
          select: { id: true, name: true, avatarUrl: true },
        })

        return {
          id: match.id,
          userId: user?.id,
          userName: user?.name,
          userAvatarUrl: user?.avatarUrl,
          targetId: target?.id,
          targetName: target?.name,
          targetAvatarUrl: target?.avatarUrl,
          status: match.status,
          createdAt: match.createdAt,
        }
      }),
    )

    return NextResponse.json(matchResult)
  } catch (error) {
    console.error('[API ROUTE ERROR !! >>> GET /api/matches ]', error)
    return NextResponse.json({ error: RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR }, { status: 500 })
  }
}
