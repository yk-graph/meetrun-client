export const dynamic = 'force-dynamic'

import { NextRequest, NextResponse } from 'next/server'

import { RESPONSE_MESSAGE } from '@/constants'
import { prisma } from '@/lib/prisma'

export async function GET(_: NextRequest, { params }: { params: { programIds: string[] } }) {
  const programIds = params.programIds

  try {
    const program = await prisma.program.findMany({
      where: {
        id: {
          in: programIds,
        },
      },
      include: {
        creator: true,
      },
    })

    if (!program) {
      return NextResponse.json({ error: RESPONSE_MESSAGE.PROGRAM_NOT_FOUND }, { status: 404 })
    }

    return NextResponse.json(program)
  } catch (error) {
    console.error('[API ROUTE ERROR !! >>> GET /api/programs/:programIds ]', error)
    return NextResponse.json({ error: RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR }, { status: 500 })
  }
}
