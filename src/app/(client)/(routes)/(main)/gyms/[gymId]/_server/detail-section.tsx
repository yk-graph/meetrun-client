import dynamic from 'next/dynamic'

import { Heading, LoadingDot } from '@/components/common'
import { InfoRow } from '@/components/row'
import { GymResponse } from '@/types'
import {
  convertCityCodeToName,
  convertLineCodeToName,
  convertPrefectureCodeToName,
  convertStationCodeToName,
} from '@/utils'

interface Props {
  gym: GymResponse
}

const InfoMap = dynamic(() => import('@/components/map/single/info-map').then((mod) => mod), {
  loading: () => <LoadingDot />,
  ssr: false,
})

async function DetailSection({ gym }: Props) {
  const displayStations = !!gym.stations.length
    ? gym.stations
        .map((station) => `${convertLineCodeToName(station.lineCode)} ${convertStationCodeToName(station.stationCode)}`)
        .join('\n')
    : '未登録'

  return (
    <section>
      <Heading tag="h2" text="ジムの情報" subText="Gym Infomation" />
      <div className="space-y-4">
        <InfoRow
          title="ジム所在地"
          body={`${convertPrefectureCodeToName(gym.prefectureCode)} ${convertCityCodeToName(gym.cityCode)}`}
        />
        <InfoRow title="駅情報" body={displayStations} />
        <InfoRow title="ジム情報" body={gym.info || '未登録'} />
        <InfoMap lat={Number(gym.lat)} lng={Number(gym.lng)} />
      </div>
    </section>
  )
}

export default DetailSection
