import { NextRequest, NextResponse } from 'next/server'

import { RESPONSE_MESSAGE } from '@/constants'
import { prisma } from '@/lib/prisma'

export async function GET(req: NextRequest) {
  try {
    const fetchData = await prisma.staff.findMany({
      include: {
        gym: true,
        user: true,
      },
    })

    // userIdの重複を排除したuserIdの配列を取得 -> 取得したfetchDataのリストからuserIdが一致するデータを取得
    const staffs = Array.from(new Set(fetchData.map((staff) => staff.userId))).map((userId) =>
      fetchData.find((item) => item.userId === userId),
    )

    return NextResponse.json(staffs)
  } catch (error) {
    console.error('[API ROUTE ERROR !! >>> GET /api/gyms ]', error)
    return NextResponse.json({ error: RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR }, { status: 500 })
  }
}
