import Link from 'next/link'

import { getGyms } from '@/actions'
import { Avatar } from '@/components/image'
import { Button } from '@/components/ui/button'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { GymIndexSearchParams } from '@/types/gym'
import { convertArrayParams, convertCityCodeToName, convertPrefectureCodeToName } from '@/utils'

async function GymResult({ searchParams }: GymIndexSearchParams) {
  const gyms = await getGyms({
    searchParams: {
      ...searchParams,
      cityCodes: convertArrayParams(searchParams.cityCodes),
    },
  }).then((res) => res.data)

  if (!gyms || !gyms.length) {
    return <p className="text-lg text-slate-500">Sorry... No gyms!!</p>
  }

  return (
    <ul className="space-y-2">
      {gyms.map((gym) => (
        <li
          key={gym.id}
          className="flex items-center justify-between gap-x-4 border-b border-gray-300 p-2 overflow-auto"
        >
          <div className="flex items-center gap-x-2">
            {/* ジム名 */}
            <div className="w-40 space-y-1 text-slate-500">
              <p className="text-xs">ジム名</p>
              <h2 className="text-sm font-bold leading-8 truncate">{gym.name}</h2>
            </div>

            {/* 所在地 */}
            <div className="w-48 space-y-1 text-slate-500">
              <p className="text-xs">所在地</p>
              <div className="flex gap-x-1 text-sm leading-8 truncate">
                <p>{convertPrefectureCodeToName(gym.prefectureCode)}</p>
                <p>{convertCityCodeToName(gym.cityCode)}</p>
              </div>
            </div>

            {/* 運営者 */}
            <div className="w-40 space-y-1 text-slate-500">
              <p className="text-xs">運営者</p>
              <div className="flex gap-x-1 text-sm truncate">
                {gym.staffs.map(({ user }) => (
                  <TooltipProvider key={user.id} delayDuration={0} skipDelayDuration={0}>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Link href={`/admin/users/${user.id}`}>
                          <Avatar
                            src={user.avatarUrl || '/image/common/default-user.png'}
                            size={'xs'}
                            alt="アバター画像"
                          />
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

            {/* ジム概要 */}
            <div className="max-w-96 space-y-1 text-slate-500">
              <p className="text-xs">ジム概要</p>
              <p className="text-sm leading-8 truncate">{gym.tagline}</p>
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
  )
}

export default GymResult
