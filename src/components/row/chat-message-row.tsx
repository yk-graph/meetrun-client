import { Avatar } from '@/components/image'
import { ChatResult } from '@/types'
import { convertUTCtoJST } from '@/utils'

interface Props {
  chat: ChatResult
  creatorId: string
}

export const ChatMessageRow = ({ chat, creatorId }: Props) => {
  const isCreator = chat.user.id === creatorId

  return (
    <div key={chat.id} className="flex gap-4 items-start">
      <div className="flex flex-col items-center gap-y-1 w-20">
        <Avatar
          src={chat.user.avatarUrl || '/image/common/default-user.png'}
          alt={chat.user.name || '未登録'}
          size="md"
        />
        <p className="text-xs text-slate-500 font-bold">{chat.user.name}</p>
      </div>
      <div className="space-y-1">
        <div className="flex items-center gap-2">
          <p className="text-xs font-bold">{convertUTCtoJST(chat.createdAt)}</p>
          {isCreator && <div className="text-xs bg-secondary py-0.5 px-1 rounded-sm text-white">主催者</div>}
        </div>
        <div className="h-[1px] w-20 bg-slate-300" />
        <p className="text-sm whitespace-pre-wrap">{chat.content}</p>
      </div>
    </div>
  )
}
