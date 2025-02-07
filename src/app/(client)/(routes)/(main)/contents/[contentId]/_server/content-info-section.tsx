import dynamic from 'next/dynamic'

import { Heading, LoadingDot } from '@/components/common'
import { InfoRow } from '@/components/row'
import { type GymResponse, type ProgramResponse } from '@/types'
import { convertLineCodeToName, convertStationCodeToName } from '@/utils'

async function fetchGym(gymId: string): Promise<GymResponse | null> {
  const res = await fetch(`${process.env.API_URL}/gyms/${gymId}`, {
    cache: 'no-store',
  })
  return res.ok ? await res.json() : null
}

async function fetchProgram(programId: string): Promise<ProgramResponse | null> {
  const res = await fetch(`${process.env.API_URL}/programs/${programId}`, {
    cache: 'no-store',
  })
  return res.ok ? await res.json() : null
}

const InfoMap = dynamic(() => import('@/components/map/single/info-map').then((mod) => mod), {
  loading: () => <LoadingDot />,
  ssr: false,
})

async function ContentInfomationSection({ gymId, programId }: { gymId: string; programId: string }) {
  const gymData = await fetchGym(gymId)
  const programData = await fetchProgram(programId)

  const [gym, program] = await Promise.all([gymData, programData])

  if (!gym || !program) {
    return null
  }

  const displayStations = !!gym.stations.length
    ? gym.stations
        .map((station) => `${convertLineCodeToName(station.lineCode)} ${convertStationCodeToName(station.stationCode)}`)
        .join('\n')
    : '未登録'

  return (
    <section className="relative h-fit w-full z-10 bg-stone-50 m-container py-8">
      <Heading tag="h2" text="プログラム情報" subText="Program Infomation" />
      <div className="flex flex-col lg:flex-row gap-y-4 lg:gap-x-8">
        <div className="space-y-4 lg:w-1/2">
          <InfoRow title="プログラム費用" body={program.fee} />
          <InfoRow title="駅情報" body={displayStations} />
          <InfoRow title="ロケーション" body={gym.location} />
          <InfoRow title="その他案内" body={program.info} />
        </div>
        <div className="lg:w-1/2">
          <InfoMap lat={Number(gym.lat)} lng={Number(gym.lng)} />
        </div>
      </div>
    </section>
  )
}

export default ContentInfomationSection
