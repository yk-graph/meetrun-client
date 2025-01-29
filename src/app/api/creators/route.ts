export const dynamic = 'force-dynamic'

import { NextRequest, NextResponse } from 'next/server'

import { RESPONSE_MESSAGE } from '@/constants'
import { prisma } from '@/lib/prisma'

export async function GET(req: NextRequest) {
  try {
    const fetchData = await prisma.user.findMany({
      include: {
        createdPrograms: {
          select: { id: true },
        },
      },
    })

    // プログラムを作成したスタッフのみを取得する
    const creators = fetchData
      .filter(({ createdPrograms }) => createdPrograms.length > 0)
      .map((data) => {
        // Tips: 返却する値はUserの情報のみにするために、データの中からcreatedProgramsを削除する
        const { createdPrograms, ...withoutCreatedPrograms } = data
        return withoutCreatedPrograms
      })

    return NextResponse.json(creators)
  } catch (error) {
    console.error('[API ROUTE ERROR !! >>> GET /api/creators ]', error)
    return NextResponse.json({ error: RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR }, { status: 500 })
  }
}
