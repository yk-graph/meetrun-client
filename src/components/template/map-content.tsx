'use client'

import Link from 'next/link'

import { LoadingDot } from '@/components/common'
import { useFetcher } from '@/hooks'
import GymMap from '../map/gym-index/gym-map'

export const MapContent = () => {
  const { fetchGymLocations } = useFetcher()

  const { gymLocations, error, isLoading } = fetchGymLocations()

  if (error)
    return (
      <div className="flex flex-col justify-center items-center gap-y-4 h-svh w-full">
        <p className="font-bold text-slate-500">ジムの位置情報を取得できませんでした。</p>
        <Link href="/" className="text-slate-500">
          TOPに戻る
        </Link>
      </div>
    )

  if (isLoading || !gymLocations)
    return (
      <div className="h-svh w-full">
        <LoadingDot height="full" />
      </div>
    )

  return <GymMap gymLocations={gymLocations} buttonLabel="詳細を見る" prefixHref="/gyms/" />
}
