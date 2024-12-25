import Link from 'next/link'
import Image from 'next/image'

import { JOB } from '@/constants'
import { GetUserResult } from '@/types'
import { convertPrefectureCodeToName } from '@/utils'

interface Props {
  user: GetUserResult
}

export const UserIndexCard = ({ user }: Props) => {
  // Tips: 重複を削除して配列にする方法 | スプレッド構文を使ってSetオブジェクトに変換してから配列に変換する
  const displayPrefecture = [...new Set(user.activeAreas.map((area) => area.prefectureCode))]
    .map((prefectureCode) => convertPrefectureCodeToName(prefectureCode))
    .join(' / ')

  return (
    <Link
      key={user.id}
      href={`/users/${user.id}`}
      className="flex min-h-24 w-full bg-white shadow-lg rounded-lg overflow-hidden hover:-translate-y-1 transform duration-300"
    >
      <div className="relative w-24 sm:w-16">
        <Image
          src={user.avatarUrl || '/image/common/default-user.png'}
          alt={user.name!}
          fill
          sizes="100%"
          priority
          className="absolute inset-0 object-cover"
        />
      </div>
      <div className="flex flex-col gap-y-1 p-2 flex-1">
        <p className="text-sm font-bold">{user.name}</p>
        <div className="h-[1px] w-10 bg-slate-300" />
        <div className="flex flex-wrap gap-x-2">
          <p className="text-xs text-slate-500 font-bold">{displayPrefecture}</p>
          {user.job && <p className="text-xs text-slate-500 font-bold">{JOB[user.job]}</p>}
        </div>
        {user.profile && <p className="text-xs whitespace-pre-wrap line-clamp-2">{user.profile}</p>}
      </div>
    </Link>
  )
}
