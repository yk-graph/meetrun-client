// queryParamater で指定した gymIds に含まれていない gym を取得する API

export const dynamic = 'force-dynamic'

import { NextRequest, NextResponse } from 'next/server'

import { FETCH_GYM_LIMIT, RESPONSE_MESSAGE } from '@/constants'
import { prisma } from '@/lib/prisma'

export async function GET(req: NextRequest) {
  try {
    const searchParams = req.nextUrl.searchParams
    const gymIds = searchParams.getAll('gymIds').join('').split(',') // Tips: getAll で取得する値は ['1,2,3'] のような形式になるので join で文字列に変換してから split で配列に変換
    const prefectureCode = Number(searchParams.get('prefectureCode'))
    const cityCodes = searchParams.getAll('cityCodes').map(Number)
    const lineCode = Number(searchParams.get('lineCode'))
    const stationCodes = searchParams.getAll('stationCodes').map(Number)
    const staffId = searchParams.get('staffId')
    const keyword = searchParams.get('keyword')
    const page = Number(searchParams.get('page'))
    const take = Number(searchParams.get('take')) || FETCH_GYM_LIMIT // 1ページに表示する件数の指定
    const order =
      searchParams.get('order') === 'asc' || searchParams.get('order') === 'desc'
        ? (searchParams.get('order') as 'asc' | 'desc')
        : 'desc'
    const skip = page ? (page - 1) * FETCH_GYM_LIMIT : undefined // 指定した件数ごとにページネーションする

    if (!gymIds) {
      return NextResponse.json({ error: RESPONSE_MESSAGE.GYM_ID_REQUIRED }, { status: 400 })
    }

    const gyms = await prisma.gym.findMany({
      where: {
        id: {
          notIn: gymIds, // Tips: notIn で配列の中に含まれていないものを取得
        },
        prefectureCode: prefectureCode || undefined,
        cityCode: cityCodes.length ? { in: cityCodes } : undefined,
        staffs: staffId ? { some: { userId: staffId } } : undefined,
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
      include: {
        staffs: {
          include: {
            user: true,
          },
        },
        stations: true,
      },
    })

    return NextResponse.json(gyms)
  } catch (error) {
    console.error('[API ROUTE ERROR !! >>> GET /api/gyms/:gymIds ]', error)
    return NextResponse.json({ error: RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR }, { status: 500 })
  }
}
