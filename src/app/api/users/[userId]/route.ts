export const dynamic = 'force-dynamic'

import { NextRequest, NextResponse } from 'next/server'

import { RESPONSE_MESSAGE } from '@/constants'
import { prisma } from '@/lib/prisma'

export async function GET(_: NextRequest, { params }: { params: { userId: string } }) {
  try {
    const user = await prisma.user.findUnique({
      where: {
        id: params.userId,
      },
      include: {
        activeAreas: true,
        stories: true,
        staffs: true,
        createdPrograms: true,
        entries: true,
      },
    })

    if (!user) {
      return NextResponse.json({ error: RESPONSE_MESSAGE.USER_NOT_FOUND }, { status: 404 })
    }

    return NextResponse.json(user)
  } catch (error) {
    console.error('[API ROUTE ERROR !! >>> GET /api/users/:userId ]', error)
    return NextResponse.json({ error: RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR }, { status: 500 })
  }
}
