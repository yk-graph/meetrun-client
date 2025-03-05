import Link from 'next/link'

import { Link as LinkIcon } from 'lucide-react'

import { AdminIndexMenuButton } from '@/components/action'
import { Avatar } from '@/components/common'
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
  const query = generateGymIndexQuery({ ...searchParams, take: '2000' })

  const res = await fetch(`${process.env.API_URL}/gyms?${query}`, {
    cache: 'no-store',
  })

  return await res.json()
}

async function GymResult({ ...props }: GymIndexSearchParams) {
  const gyms = await fetchGyms(props)

  if (!gyms || !gyms.length) {
    return <p className="text-sm text-stone-500">Sorry... No gyms!!</p>
  }

  return (
    <Table>
      <TableCaption>ページネーション実装予定</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>ジム名</TableHead>
          <TableHead>所在地</TableHead>
          <TableHead>駅情報</TableHead>
          <TableHead>運営者</TableHead>
          <TableHead>連携プログラム</TableHead>
          <TableHead></TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {gyms.map((gym) => (
          <TableRow key={gym.id}>
            {/* ジム名 */}
            <TableCell className="text-sm truncate max-w-[480px]">{gym.name}</TableCell>
            {/* 所在地 */}
            <TableCell className="text-sm truncate">
              <span>{convertPrefectureCodeToName(gym.prefectureCode)}</span>
              <span className="truncate">{convertCityCodeToName(gym.cityCode)}</span>
            </TableCell>
            {/* 駅情報 */}
            <TableCell>
              {!gym.stations.length ? (
                <p className="text-sm">未設定</p>
              ) : gym.stations.length === 1 ? (
                <p className="text-sm truncate">
                  {convertLineCodeToName(gym.stations[0].lineCode)}{' '}
                  {convertStationCodeToName(gym.stations[0].stationCode)}
                </p>
              ) : (
                <div className="flex gap-x-1 text-sm">
                  <span className="truncate">
                    {convertLineCodeToName(gym.stations[0].lineCode)}{' '}
                    {convertStationCodeToName(gym.stations[0].stationCode)}
                  </span>
                  <span className="truncate">他{gym.stations.length - 1}駅</span>
                </div>
              )}
            </TableCell>
            {/* 運営者 */}
            <TableCell className="flex gap-x-1 w-32">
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
            {/* 連携プログラム */}
            <TableCell>
              <div className="flex items-center gap-x-2 w-40">
                {gym.contents.length ? (
                  <p className="text-sm">{gym.contents.length}件のプログラム</p>
                ) : (
                  <p className="text-sm text-stone-500">連携なし</p>
                )}
                <Link prefetch href={`/admin/gyms/${gym.id}/contents`}>
                  <LinkIcon size={16} className="stroke-stone-500" />
                </Link>
              </div>
            </TableCell>
            <TableCell>
              <AdminIndexMenuButton
                items={[
                  {
                    label: '詳細',
                    href: `/gyms/${gym.id}`,
                  },
                  {
                    label: '編集',
                    href: `/admin/gyms/${gym.id}/edit`,
                  },
                  {
                    label: 'プログラム連携',
                    href: `/admin/gyms/${gym.id}/contents`,
                  },
                  {
                    label: 'コピー',
                    actionCopyType: 'gym',
                    actionCopyId: gym.id,
                  },
                ]}
              />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

export default GymResult
