export const dynamic = 'force-dynamic'

import { NextRequest, NextResponse } from 'next/server'
import { Category } from '@prisma/client'

import { FETCH_PROGRAM_LIMIT, RESPONSE_MESSAGE } from '@/constants'
import { prisma } from '@/lib/prisma'

export async function GET(req: NextRequest) {
  try {
    const searchParams = req.nextUrl.searchParams
    const creatorId = searchParams.get('creatorId')
    const categories = searchParams.getAll('categories') as Category[]
    const keyword = searchParams.get('keyword')
    const page = Number(searchParams.get('page'))
    const order =
      searchParams.get('order') === 'asc' || searchParams.get('order') === 'desc'
        ? (searchParams.get('order') as 'asc' | 'desc')
        : 'desc'
    const skip = page ? (page - 1) * FETCH_PROGRAM_LIMIT : undefined // 指定した件数ごとにページネーションする

    const programs = await prisma.program.findMany({
      where: {
        creatorId: creatorId || undefined,
        category: categories.length ? { in: categories } : undefined,
        OR: [{ title: { contains: keyword || '' } }, { description: { contains: keyword || '' } }],
      },
      take: FETCH_PROGRAM_LIMIT, // 1ページに表示する件数の指定
      skip, // 何件目から取得するかの指定
      orderBy: {
        updatedAt: order,
      },
      include: {
        creator: true,
        contents: true,
      },
    })

    return NextResponse.json(programs)
  } catch (error) {
    console.error('[API ROUTE ERROR !! >>> GET /api/programs ]', error)
    return NextResponse.json({ error: RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR }, { status: 500 })
  }
}
