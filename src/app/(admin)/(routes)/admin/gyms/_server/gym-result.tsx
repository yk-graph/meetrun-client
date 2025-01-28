import Link from 'next/link'

import { Avatar } from '@/components/common'
import { Button } from '@/components/ui/button'
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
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

  const res = await fetch(`${process.env.API_URL}/gyms?${query}`, {
    cache: 'no-cache',
  })

  return await res.json()
}

async function GymResult({ ...props }: GymIndexSearchParams) {
  const gyms = await fetchGyms(props)

  if (!gyms || !gyms.length) {
    return <p className="text-lg text-slate-500">Sorry... No gyms!!</p>
  }

  return (
    <Table>
      <TableCaption>ページネーション実装予定</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead className="w-40">ジム名</TableHead>
          <TableHead className="w-40">所在地</TableHead>
          <TableHead className="w-64">駅情報</TableHead>
          <TableHead className="w-40">運営者</TableHead>
          <TableHead className="w-32"></TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {gyms.map((gym) => (
          <TableRow key={gym.id}>
            <TableCell className="text-sm truncate">{gym.name}</TableCell>
            <TableCell className="text-sm truncate">
              <span>{convertPrefectureCodeToName(gym.prefectureCode)}</span>
              <span className="truncate">{convertCityCodeToName(gym.cityCode)}</span>
            </TableCell>
            <TableCell>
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
            </TableCell>
            <TableCell className="flex gap-x-1">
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
            </TableCell>
            <TableCell>
              <div className="flex items-center gap-x-2">
                <Button size={'sm'} variant={'outline'}>
                  <Link href={`/gyms/${gym.id}`}>詳細</Link>
                </Button>
                <Button size={'sm'}>
                  <Link href={`/admin/gyms/${gym.id}/edit`}>編集</Link>
                </Button>
              </div>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

export default GymResult
