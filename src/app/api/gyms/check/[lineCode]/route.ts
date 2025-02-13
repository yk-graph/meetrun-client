export const dynamic = 'force-dynamic'

import { NextRequest, NextResponse } from 'next/server'

import { RESPONSE_MESSAGE } from '@/constants'
import { prisma } from '@/lib/prisma'
import { GetRegisteredStationGym } from '@/types'

import stationData from '@/data/station.json'

// lineCodeに紐づく駅に対してジムが登録されているかどうかを判定して値を返す
export async function GET(_: NextRequest, { params }: { params: { lineCode: string } }) {
  const stationCodes = stationData
    .filter((station) => station.lineCode === Number(params.lineCode))
    .map((station) => station.id)

  const resultGyms: GetRegisteredStationGym[] = []

  try {
    for (const stationCode of stationCodes) {
      const gymStation = await prisma.gymStation.findFirst({
        where: {
          stationCode,
        },
        include: {
          gym: true,
        },
      })

      if (gymStation) {
        resultGyms.push({ stationCode, gym: gymStation.gym })
      } else {
        resultGyms.push({ stationCode, gym: null })
      }
    }

    return NextResponse.json(resultGyms)
  } catch (error) {
    console.error('[API ROUTE ERROR !! >>> GET /api/gym/line-check/:lineCode ]', error)
    return NextResponse.json({ error: RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR }, { status: 500 })
  }
}
