export const dynamic = 'force-dynamic'

import { NextRequest, NextResponse } from 'next/server'

import { RESPONSE_MESSAGE } from '@/constants'
import { prisma } from '@/lib/prisma'

export async function GET(_: NextRequest, { params }: { params: { contentId: string } }) {
  try {
    const content = await prisma.content.findUnique({
      where: {
        id: params.contentId,
      },
      include: {
        gym: {
          include: {
            stations: true,
          },
        },
        program: true,
      },
    })

    if (!content) {
      return NextResponse.json({ error: RESPONSE_MESSAGE.CONTENT_NOT_FOUND }, { status: 404 })
    }

    return NextResponse.json(content)
  } catch (error) {
    console.error('[API ROUTE ERROR !! >>> GET /api/contents/:contentId ]', error)
    return NextResponse.json({ error: RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR }, { status: 500 })
  }
}
