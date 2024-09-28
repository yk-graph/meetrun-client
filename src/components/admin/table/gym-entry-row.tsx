'use client'

import Link from 'next/link'

import { UpdateEntryGymForm } from '@/components/admin/form'
import { Avatar, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { TABLE_DATA_WIDTH_CHANGE_STATUS, TABLE_DATA_WIDTH_DATE, TABLE_DATA_WIDTH_STATUS } from '@/constants'
import { EntryStatus } from '@/enums'
import { useAdminModal } from '@/stores'
import { FetchGymEntryType } from '@/types'
import { formatJstString } from '@/utils'

interface GymEntryRowProps {
  entry: FetchGymEntryType
}

export const GymEntryRow = ({ entry }: GymEntryRowProps) => {
  const { onOpen, setContent } = useAdminModal()

  const handleClick = () => {
    onOpen()
    setContent(<UpdateEntryGymForm entry={entry} />)
  }

  return (
    <div className="w-full bg-white rounded-md py-2 px-4 flex items-center gap-4">
      {/* ステータス */}
      <div className={`text-sm w-${TABLE_DATA_WIDTH_STATUS}`}>
        <Badge variant={entry.status === 'PENDING' ? 'warning' : 'default'}>{EntryStatus[entry.status]}</Badge>
      </div>

      {/* 開催日 */}
      <div className={`text-sm font-bold w-${TABLE_DATA_WIDTH_DATE}`}>
        {entry.startDate ? (
          formatJstString({ date: entry.startDate })
        ) : (
          <span className="text-yellow-700">日程未設定</span>
        )}
      </div>

      {/* ジム名 */}
      <div className="text-sm flex-1">
        <Link href={`/admin/gyms?id=${entry.gymId}`}>MeetRun{entry.gym.name}</Link>
      </div>

      {/* ユーザー */}
      <div className="text-sm flex items-center gap-x-2 flex-1">
        <Avatar className="h-8 w-8">
          <AvatarImage src={entry.user.avatarUrl || '/images/common/default-user.png'} alt="avatar" />
        </Avatar>
        <Link href={`/admin/users?id=${entry.userId}`}>{entry.user.name}</Link>
      </div>

      {/* 開催日 */}
      <div className={`text-sm w-${TABLE_DATA_WIDTH_DATE}`}>{formatJstString({ date: entry.createdAt })}</div>

      {/* ステータス変更 */}
      <div className={`w-${TABLE_DATA_WIDTH_CHANGE_STATUS}`}>
        <Button size={'sm'} onClick={handleClick}>
          ステータス変更
        </Button>
      </div>
    </div>
  )
}
