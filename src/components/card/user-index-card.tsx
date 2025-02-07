import Link from 'next/link'

import { Avatar, SmallHeading } from '@/components/common'
import { UserIndexResponse } from '@/types'
import { convertPrefectureCodeToName } from '@/utils'

interface Props {
  user: UserIndexResponse
}

export const UserIndexCard = ({ user }: Props) => {
  // Tips: 重複を削除して配列にする方法 | スプレッド構文を使ってSetオブジェクトに変換してから配列に変換する
  const displayPrefecture = [...new Set(user.activeAreas.map((area) => area.prefectureCode))]
    .map((code) => convertPrefectureCodeToName(code))
    .join(',')

  return (
    <Link href={`/users/${user.id}`} key={user.id} className="flex flex-col items-center gap-y-2">
      <Avatar src={user.avatarUrl} alt="ユーザー画像" size={'3xl'} />
      <div className="text-center space-y-1">
        <SmallHeading title={user.name} alignCenter />
        <p className="text-xs text-stone-500">{user.company}</p>
        <p className="text-xs text-stone-500">{displayPrefecture}</p>
      </div>
    </Link>
  )
}
