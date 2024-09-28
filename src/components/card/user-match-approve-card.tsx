import Link from 'next/link'

import { ChevronsRight } from 'lucide-react'

import { LinkChatRoomButton } from '@/components/action-button'
import { Avatar, AvatarImage } from '@/components/ui/avatar'
import { FetchMatchRequestsType } from '@/types'
import { formatJstString } from '@/utils'

interface UserMatchApproveCardProps {
  matchRequest: FetchMatchRequestsType
}

export const UserMatchApproveCard = ({ matchRequest }: UserMatchApproveCardProps) => {
  return (
    <div className="flex items-center justify-between w-full py-2 px-2 sm:px-4 rounded-md shadow-lg">
      <div className="flex items-center gap-x-2 sm:gap-x-4">
        {/* senderとreceiverのAvatar画像 */}
        <div className="flex items-center sm:gap-x-2">
          <Link href={`/users/${matchRequest.sender.id}`}>
            <Avatar className="h-12 w-12">
              <AvatarImage
                src={matchRequest.sender.avatarUrl || '/images/common/default-user.png'}
                alt="senderAvatar"
              />
            </Avatar>
          </Link>
          <ChevronsRight className="h-6 w-6 stroke-slate-500" />
          <Link href={`/users/${matchRequest.receiver.id}`}>
            <Avatar className="h-12 w-12">
              <AvatarImage
                src={matchRequest.receiver.avatarUrl || '/images/common/default-user.png'}
                alt="senderAvatar"
              />
            </Avatar>
          </Link>
        </div>

        {/* 承認された日 */}
        <div>
          <div className="text-xs font-bold">Approved</div>
          {matchRequest.approvedAt && (
            <div className="text-sm text-slate-500">
              {formatJstString({
                date: matchRequest.approvedAt,
                year: true,
                hour: false,
                minute: false,
                weekday: false,
              })}
            </div>
          )}
        </div>
      </div>

      {/* ステータス | 現在のユーザーがリクエストを送ったケース */}
      <LinkChatRoomButton chatRoomUrl={matchRequest.chatRoomUrl} />
    </div>
  )
}
