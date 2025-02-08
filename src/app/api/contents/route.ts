export const dynamic = 'force-dynamic'

import { NextRequest, NextResponse } from 'next/server'

import { FETCH_CONTENT_LIMIT, FETCH_PROGRAM_LIMIT, RESPONSE_MESSAGE } from '@/constants'
import { prisma } from '@/lib/prisma'
import { Category } from '@prisma/client'

export async function GET(req: NextRequest) {
  try {
    const searchParams = req.nextUrl.searchParams
    const gymId = searchParams.get('gymId')
    const programId = searchParams.get('programId')
    const companyCode = Number(searchParams.get('companyCode'))
    const lineCode = Number(searchParams.get('lineCode'))
    const stationCode = Number(searchParams.get('stationCode'))
    const category = searchParams.get('category') as Category
    const page = Number(searchParams.get('page'))
    const order =
      searchParams.get('order') === 'asc' || searchParams.get('order') === 'desc'
        ? (searchParams.get('order') as 'asc' | 'desc')
        : 'desc'
    const skip = page ? (page - 1) * FETCH_CONTENT_LIMIT : undefined // 指定した件数ごとにページネーションする

    const contents = await prisma.content.findMany({
      where: {
        gymId: gymId || undefined,
        programId: programId || undefined,
        gym: {
          stations: {
            some: {
              companyCode: companyCode || undefined,
              lineCode: lineCode || undefined,
              stationCode: stationCode || undefined,
            },
          },
        },
        program: {
          category: category || undefined,
        },
      },
      take: FETCH_PROGRAM_LIMIT, // 1ページに表示する件数の指定
      skip, // 何件目から取得するかの指定
      include: {
        gym: {
          include: {
            stations: true,
          },
        },
        program: {
          include: {
            creator: true,
          },
        },
      },
    })

    return NextResponse.json(contents)
  } catch (error) {
    console.error('[API ROUTE ERROR !! >>> GET /api/contents ]', error)
    return NextResponse.json({ error: RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR }, { status: 500 })
  }
}
