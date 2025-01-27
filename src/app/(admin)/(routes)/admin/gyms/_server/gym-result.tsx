import Link from 'next/link'

import { Avatar } from '@/components/common'
import { Button } from '@/components/ui/button'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { GymIndexResponse, GymIndexSearchParams } from '@/types'
import {
  convertCityCodeToName,
  convertLineCodeToName,
  convertPrefectureCodeToName,
  convertStationCodeToName,
  generateGymIndexQuery,
} from '@/utils'

async function fetchGyms(searchParams: GymIndexSearchParams): Promise<GymIndexResponse[]> {
  const query = generateGymIndexQuery(searchParams)

  const data = await fetch(`${process.env.API_URL}/gyms?${query}`, {
    cache: 'no-cache',
  })

  return await data.json()
}

async function GymResult({ ...props }: GymIndexSearchParams) {
  const gyms = await fetchGyms(props)

  if (!gyms || !gyms.length) {
    return <p className="text-lg text-slate-500">Sorry... No gyms!!</p>
  }

  return (
    <section className="space-y-4">
      <ul className="space-y-2">
        {gyms.map((gym) => (
          <li
            key={gym.id}
            className="flex items-center justify-between gap-x-4 border-b border-gray-300 p-2 overflow-auto"
          >
            <div className="flex items-center gap-x-2 w-full">
              {/* ジム名 */}
              <div className="w-32 space-y-1 text-slate-500">
                <p className="text-xs">ジム名</p>
                <h2 className="text-sm font-bold leading-8 truncate">{gym.name}</h2>
              </div>

              {/* 所在地 */}
              <div className="w-48 space-y-1 text-slate-500">
                <p className="text-xs">所在地</p>
                <div className="flex gap-x-1 text-sm leading-8 truncate">
                  <span>{convertPrefectureCodeToName(gym.prefectureCode)}</span>
                  <span className="truncate">{convertCityCodeToName(gym.cityCode)}</span>
                </div>
              </div>

              {/* 駅情報 */}
              <div className="flex-1 min-w-40 space-y-1 text-slate-500">
                <p className="text-xs">駅情報</p>
                {!gym.stations.length ? (
                  <p className="text-sm leading-8">未設定</p>
                ) : gym.stations.length === 1 ? (
                  <p className="text-sm leading-8 truncate">
                    {convertLineCodeToName(gym.stations[0].lineCode)}{' '}
                    {convertStationCodeToName(gym.stations[0].stationCode)}
                  </p>
                ) : (
                  <div className="flex gap-x-1 text-sm leading-8">
                    <span className="truncate">
                      {convertLineCodeToName(gym.stations[0].lineCode)}{' '}
                      {convertStationCodeToName(gym.stations[0].stationCode)}
                    </span>
                    <span className="truncate">他{gym.stations.length - 1}駅</span>
                  </div>
                )}
              </div>

              {/* 運営者 */}
              <div className="min-w-20 max-w-40 space-y-1 text-slate-500">
                <p className="text-xs">運営者</p>
                <div className="flex gap-x-1 text-sm truncate">
                  {gym.staffs.map(({ user }) => (
                    <TooltipProvider key={user.id} delayDuration={0} skipDelayDuration={0}>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Link href={`/admin/users/${user.id}`}>
                            <Avatar src={user.avatarUrl} size={'xs'} alt="アバター画像" />
                          </Link>
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>{user.name}</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  ))}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-x-2">
              <Button size={'sm'} variant={'outline'}>
                <Link href={`/gyms/${gym.id}`}>詳細</Link>
              </Button>
              <Button size={'sm'}>
                <Link href={`/admin/gyms/${gym.id}/edit`}>編集</Link>
              </Button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default GymResult
