import Image from 'next/image'
import Link from 'next/link'

import { ConnectContentButton, DisconnectContentButton } from '@/components/action'
import { GymIndexResponse } from '@/types'
import { convertCityCodeToName, convertPrefectureCodeToName } from '@/utils'

interface Props {
  gym: GymIndexResponse
  programId: string
  actionType: 'connect' | 'disconnect'
}

export const GymContentRow = ({ gym, programId, actionType }: Props) => {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-x-8">
        <Link href={`/admin/gyms/${gym.id}/edit`} className="flex items-center gap-x-4">
          <div className="relative h-12 w-24 rounded-md overflow-hidden">
            <Image
              src={gym.imageUrl}
              alt={gym.name}
              fill
              sizes="100%"
              priority={true}
              className="absolute inset-0 object-cover"
            />
          </div>
          <p className="text-sm whitespace-pre-wrap w-40">{gym.name}</p>
        </Link>
        <p className="text-sm">
          {convertPrefectureCodeToName(gym.prefectureCode)} {convertCityCodeToName(gym.cityCode)}
        </p>
      </div>
      {actionType === 'connect' && <ConnectContentButton gymId={gym.id} programId={programId} />}
      {actionType === 'disconnect' && <DisconnectContentButton gymId={gym.id} programId={programId} />}
    </div>
  )
}
