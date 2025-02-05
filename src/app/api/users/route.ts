export const dynamic = 'force-dynamic'

import { NextRequest, NextResponse } from 'next/server'

import { FETCH_USER_LIMIT, RESPONSE_MESSAGE } from '@/constants'
import { prisma } from '@/lib/prisma'

export async function GET(req: NextRequest) {
  try {
    const searchParams = req.nextUrl.searchParams
    const keyword = searchParams.get('keyword')
    const page = Number(searchParams.get('page'))
    const order =
      searchParams.get('order') === 'asc' || searchParams.get('order') === 'desc'
        ? (searchParams.get('order') as 'asc' | 'desc')
        : 'desc'
    const skip = page ? (page - 1) * FETCH_USER_LIMIT : undefined // 指定した件数ごとにページネーションする

    const fetchData = await prisma.user.findMany({
      where: {
        OR: [
          { name: { contains: keyword || '' } },
          { email: { contains: keyword || '' } },
          { tel: { contains: keyword || '' } },
          { company: { contains: keyword || '' } },
        ],
      },
      include: {
        activeAreas: true,
      },
    })

    // Tips: 特定のプロパティを取り除く方法 | mapの引数にオブジェクトを渡して、必要なプロパティだけを取り出す
    const users = fetchData.map(({ password, ...user }) => user)

    return NextResponse.json(users)
  } catch (error) {
    console.error('[API ROUTE ERROR !! >>> GET /api/users ]', error)
    return NextResponse.json({ error: RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR }, { status: 500 })
  }
}
