// queryParamater で指定した gymIds に含まれていない gym を取得する API

export const dynamic = 'force-dynamic'

import { NextRequest, NextResponse } from 'next/server'

import { RESPONSE_MESSAGE } from '@/constants'
import { prisma } from '@/lib/prisma'

export async function GET(req: NextRequest) {
  try {
    const searchParams = req.nextUrl.searchParams
    const gymIds = searchParams.getAll('gymIds').join('').split(',') // Tips: getAll で取得する値は ['1,2,3'] のような形式になるので join で文字列に変換してから split で配列に変換

    if (!gymIds) {
      return NextResponse.json({ error: RESPONSE_MESSAGE.GYM_ID_REQUIRED }, { status: 400 })
    }

    const gyms = await prisma.gym.findMany({
      where: {
        id: {
          notIn: gymIds, // Tips: notIn で配列の中に含まれていないものを取得
        },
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
