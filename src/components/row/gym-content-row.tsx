'use client'

import Image from 'next/image'
import Link from 'next/link'

import { ConnectContentButton, DisconnectContentButton } from '@/components/action'
import { Checkbox } from '@/components/ui/checkbox'
import { GymIndexResponse } from '@/types'
import { convertCityCodeToName, convertPrefectureCodeToName } from '@/utils'

interface Props {
  gym: GymIndexResponse
  programId: string
  checked?: boolean
  handleCheck?: (gymId: string) => void
  actionType: 'connect' | 'disconnect'
}

export const GymContentRow = ({ gym, programId, checked, handleCheck, actionType }: Props) => {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-x-4">
        {checked && handleCheck && (
          <Checkbox value={gym.id} checked={checked} onCheckedChange={() => handleCheck(gym.id)} />
        )}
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
