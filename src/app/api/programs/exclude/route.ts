// queryParamater で指定した programIds に含まれていない program を取得する API

export const dynamic = 'force-dynamic'

import { NextRequest, NextResponse } from 'next/server'

import { RESPONSE_MESSAGE } from '@/constants'
import { prisma } from '@/lib/prisma'

export async function GET(req: NextRequest) {
  try {
    const searchParams = req.nextUrl.searchParams
    const programIds = searchParams.getAll('programIds').join('').split(',') // Tips: getAll で取得する値は ['1,2,3'] のような形式になるので join で文字列に変換してから split で配列に変換

    if (!programIds) {
      return NextResponse.json({ error: RESPONSE_MESSAGE.PROGRAM_ID_REQUIRED }, { status: 400 })
    }

    const programs = await prisma.program.findMany({
      where: {
        id: {
          notIn: programIds, // Tips: notIn で配列の中に含まれていないものを取得
        },
      },
      include: {
        creator: true,
      },
    })

    return NextResponse.json(programs)
  } catch (error) {
    console.error('[API ROUTE ERROR !! >>> GET /api/programs/exclude ]', error)
    return NextResponse.json({ error: RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR }, { status: 500 })
  }
}
