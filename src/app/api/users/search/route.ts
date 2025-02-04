export const dynamic = 'force-dynamic'

import { NextRequest, NextResponse } from 'next/server'

import { RESPONSE_MESSAGE } from '@/constants'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function GET(req: NextRequest) {
  try {
    const session = await auth()
    const userId = session?.user.id

    // 認証チェック
    if (!userId) {
      return NextResponse.json({ error: RESPONSE_MESSAGE.UNAUTHORIZED }, { status: 401 })
    }

    const searchParams = req.nextUrl.searchParams
    const name = searchParams.get('name')

    // クエリパラメーターに何も含まれない場合はnull
    if (name === null || name === '') {
      return NextResponse.json(null)
    }

    const fetchData = await prisma.user.findMany({
      where: {
        name: {
          contains: name,
        },
      },
    })

    // Tips: 特定のプロパティを取り除く方法 | mapの引数にオブジェクトを渡して、必要なプロパティだけを取り出す
    const users = fetchData.map(({ password, ...user }) => user)

    return NextResponse.json(users)
  } catch (error) {
    console.error('[API ROUTE ERROR !! >>> GET /api/users/search ]', error)
    return NextResponse.json({ error: RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR }, { status: 500 })
  }
}
