import Link from 'next/link'

import { ChevronsRight } from 'lucide-react'

import { UpdateMatchButton } from '@/components/action-button'
import { Avatar, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { CurrentUserType, FetchMatchRequestsType } from '@/types'
import { formatJstDate } from '@/utils'

interface UserMatchRequestCardProps {
  matchRequest: FetchMatchRequestsType
  currentUser: CurrentUserType
}

export const UserMatchRequestCard = ({ matchRequest, currentUser }: UserMatchRequestCardProps) => {
  return (
    <div className="flex items-center justify-between w-full py-2 px-2 sm:px-4 rounded-md shadow-lg">
      <div className="flex items-center gap-x-2 sm:gap-x-4">
        {/* senderとreceiverのAvatar画像 */}
        <div className="flex items-center">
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

        {/* リクエスト発生日 */}
        <div>
          <div className="text-xs font-bold">{matchRequest.senderId === currentUser.id ? 'Send' : 'Received'}</div>
          <div className="text-sm text-slate-500">
            {formatJstDate({ date: matchRequest.createdAt, year: true, hour: false, minute: false, weekday: false })}
          </div>
        </div>
      </div>

      {/* ステータス | 現在のユーザーがリクエストを送ったケース */}
      {matchRequest.senderId === currentUser.id &&
        ((matchRequest.status === 'PENDING' && <Badge>リクエスト中</Badge>) ||
          (matchRequest.status === 'REJECTED' && <Badge variant={'secondary'}>承認保留</Badge>))}

      {/* ステータス | 現在のユーザーがリクエストを受け取ったケース */}
      {matchRequest.receiverId === currentUser.id && (
        <div className="flex gap-x-2 sm:gap-x-4">
          <UpdateMatchButton
            senderId={matchRequest.senderId}
            receiverId={matchRequest.receiverId}
            status={'APPROVED'}
          />
          <UpdateMatchButton
            senderId={matchRequest.senderId}
            receiverId={matchRequest.receiverId}
            status={'REJECTED'}
          />
        </div>
      )}
    </div>
  )
}
