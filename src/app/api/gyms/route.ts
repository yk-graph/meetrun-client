export const dynamic = 'force-dynamic'

import { NextRequest, NextResponse } from 'next/server'

import { FETCH_GYM_LIMIT, RESPONSE_MESSAGE } from '@/constants'
import { prisma } from '@/lib/prisma'

export async function GET(req: NextRequest) {
  try {
    const searchParams = req.nextUrl.searchParams
    const prefectureCode = Number(searchParams.get('prefectureCode'))
    const cityCodes = searchParams.getAll('cityCodes').map(Number)
    const lineCode = Number(searchParams.get('lineCode'))
    const stationCodes = searchParams.getAll('stationCodes').map(Number)
    const staffId = searchParams.get('staffId')
    const keyword = searchParams.get('keyword')
    const lat = Number(searchParams.get('lat'))
    const lng = Number(searchParams.get('lng'))
    const page = Number(searchParams.get('page'))
    const take = Number(searchParams.get('take')) || FETCH_GYM_LIMIT // 1ページに表示する件数の指定
    const order =
      searchParams.get('order') === 'asc' || searchParams.get('order') === 'desc'
        ? (searchParams.get('order') as 'asc' | 'desc')
        : 'desc'
    const skip = page ? (page - 1) * FETCH_GYM_LIMIT : undefined // 指定した件数ごとにページネーションする

    const gyms = await prisma.gym.findMany({
      where: {
        prefectureCode: prefectureCode || undefined,
        cityCode: cityCodes.length ? { in: cityCodes } : undefined,
        staffs: staffId ? { some: { userId: staffId } } : undefined,
        lat: lat ? { gt: lat - 0.02, lt: lat + 0.02 } : undefined,
        lng: lng ? { gt: lng - 0.02, lt: lng + 0.02 } : undefined,
        stations: lineCode
          ? { some: { lineCode } }
          : stationCodes.length
            ? { some: { stationCode: { in: stationCodes } } }
            : undefined,
        OR: [
          { name: { contains: keyword || '' } },
          { tagline: { contains: keyword || '' } },
          { info: { contains: keyword || '' } },
          { location: { contains: keyword || '' } },
        ],
      },
      take,
      skip, // 何件目から取得するかの指定
      orderBy: {
        updatedAt: order,
      },
      include: {
        staffs: {
          include: {
            user: true,
          },
        },
        stations: true,
        contents: true,
      },
    })

    return NextResponse.json(gyms)
  } catch (error) {
    console.error('[API ROUTE ERROR !! >>> GET /api/gyms ]', error)
    return NextResponse.json({ error: RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR }, { status: 500 })
  }
}
