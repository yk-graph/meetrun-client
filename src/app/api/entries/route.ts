export const dynamic = 'force-dynamic'

import { EntryStatus } from '@prisma/client'
import { NextRequest, NextResponse } from 'next/server'

import { FETCH_ENTRY_LIMIT, RESPONSE_MESSAGE } from '@/constants'
import { prisma } from '@/lib/prisma'

export async function GET(req: NextRequest) {
  try {
    const searchParams = req.nextUrl.searchParams
    const status = searchParams.get('status')
    const page = Number(searchParams.get('page'))
    const take = Number(searchParams.get('take')) || FETCH_ENTRY_LIMIT // 1ページに表示する件数の指定
    const order =
      searchParams.get('order') === 'asc' || searchParams.get('order') === 'desc'
        ? (searchParams.get('order') as 'asc' | 'desc')
        : 'desc'
    const skip = page ? (page - 1) * FETCH_ENTRY_LIMIT : undefined // 指定した件数ごとにページネーションする

    const entries = await prisma.entry.findMany({
      where: {
        status: status ? (status as EntryStatus) : undefined,
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
          },
        },
        content: {
          select: {
            gym: true,
            program: true,
          },
        },
      },
      take,
      orderBy: { createdAt: order },
    })

    return NextResponse.json(entries)
  } catch (error) {
    console.error('[API ROUTE ERROR !! >>> GET /api/entries ]', error)
    return NextResponse.json({ error: RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR }, { status: 500 })
  }
}
