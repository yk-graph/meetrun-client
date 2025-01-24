import { NextRequest, NextResponse } from 'next/server'

import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { RESPONSE_MESSAGE } from '@/constants'

export async function GET(req: NextRequest) {
  try {
    const session = await auth()
    const userId = session?.user?.id

    // 認証チェック
    if (!userId) {
      return new NextResponse('認証エラー', { status: 401 })
    }

    const searchParams = req.nextUrl.searchParams
    const name = searchParams.get('name') as string

    // クエリパラメーターに何も含まれない場合はnull
    if (name === null || name === '') {
      return NextResponse.json(null)
    }

    const users = await prisma.user.findMany({
      where: {
        name: {
          contains: name,
        },
      },
    })

    return NextResponse.json(users)
  } catch (error) {
    console.log('[API ROUTE ERROR !! >>> /api/users ]', error)
    return new NextResponse(RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR, { status: 500 })
  }
}
