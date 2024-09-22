import Link from 'next/link'

import { ChevronsRight } from 'lucide-react'

import { Avatar, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  TABLE_DATA_WIDTH_CHATROOM,
  TABLE_DATA_WIDTH_DETAIL,
  TABLE_DATA_WIDTH_START_DATE,
  TABLE_DATA_WIDTH_STATUS,
  TABLE_DATA_WIDTH_USER,
} from '@/constants'
import { RequestStatus } from '@/enums'
import { FetchMatchRequestsType } from '@/types'
import { formatJstDate } from '@/utils'

interface MatchRequestRowProps {
  match: FetchMatchRequestsType
}

export const MatchRequestRow = ({ match }: MatchRequestRowProps) => {
  return (
    <div className="w-full bg-white rounded-md py-2 px-4 flex items-center gap-4">
      <div className={`text-sm w-${TABLE_DATA_WIDTH_STATUS}`}>
        <Badge>{RequestStatus[match.status]}</Badge>
      </div>

      <div className={`text-sm flex items-center justify-center gap-x-2 w-${TABLE_DATA_WIDTH_USER}`}>
        <Avatar className="h-8 w-8">
          <AvatarImage src={match.sender.avatarUrl || '/images/common/default-user.png'} alt="avatar" />
        </Avatar>
        <Link href={`/admin/users?id=${match.senderId}`}>{match.sender.name}</Link>
      </div>

      <ChevronsRight className="w-10" />

      <div className={`text-sm flex items-center justify-center gap-x-2 w-${TABLE_DATA_WIDTH_USER}`}>
        <Avatar className="h-8 w-8">
          <AvatarImage src={match.receiver.avatarUrl || '/images/common/default-user.png'} alt="avatar" />
        </Avatar>
        <Link href={`/admin/users?id=${match.receiverId}`}>{match.receiver.name}</Link>
      </div>

      <div className={`text-sm w-${TABLE_DATA_WIDTH_START_DATE}`}>{formatJstDate({ date: match.createdAt })}</div>

      <div className={`text-sm w-${TABLE_DATA_WIDTH_START_DATE}`}>
        {match.approvedAt ? (
          formatJstDate({ date: match.approvedAt })
        ) : (
          <span className="text-yellow-700 font-bold">未承認</span>
        )}
      </div>

      <div className={`w-${TABLE_DATA_WIDTH_CHATROOM}`}>
        {match.chatRoomUrl ? (
          <Link href={`${match.chatRoomUrl}`}>
            <Button variant={'ghost'} size={'sm'}>
              詳細
            </Button>
          </Link>
        ) : (
          <span className="text-sm text-yellow-700 font-bold">URL未設定</span>
        )}
      </div>

      <div className={`w-${TABLE_DATA_WIDTH_DETAIL}`}>
        <Link href={`/admin/matches/${match.id}`}>
          <Button variant={'ghost'} size={'sm'}>
            詳細
          </Button>
        </Link>
      </div>
    </div>
  )
}
