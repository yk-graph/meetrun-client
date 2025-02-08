import Image from 'next/image'
import Link from 'next/link'

import { convertPrefectureCodeToName, convertStationCodeToName } from '@/utils'

interface Props {
  href: string
  src: string
  name: string
  location?: string
  prefectureCode?: number
  stationCode?: number
}

export const GymIndexCard = ({ href, src, name, location, prefectureCode, stationCode }: Props) => {
  return (
    <Link href={href} prefetch className="relative aspect-video rounded-md overflow-hidden group">
      <Image src={src} alt="カバー画像" fill sizes="100%" priority={true} className="absolute inset-0 object-cover" />
      <div className="absolute inset-0 bg-black/25 group-hover:bg-black/0 transition group-hover:duration-300" />
      <div className="absolute z-10 inset-0 m-auto h-fit w-fit flex flex-col items-center px-4 text-white text-center space-y-1">
        <h3>{name}</h3>
        {location && <p className="text-xs font-hPro6">in {location}</p>}
        {prefectureCode && stationCode && <div className="h-[1px] w-20 bg-white" />}
        {prefectureCode && stationCode && (
          <p className="text-xs font-hPro6">
            {convertPrefectureCodeToName(prefectureCode)} @{convertStationCodeToName(stationCode)}駅
          </p>
        )}
      </div>
    </Link>
  )
}
