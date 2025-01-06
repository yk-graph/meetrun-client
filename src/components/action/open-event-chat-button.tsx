'use client'

import { useChatModal } from '@/stores'

interface Props {
  userId: string // 現在ログインしているユーザー(チャットを送ろうとしているユーザー)
  evnetId: string // チャットで質問を送るイベントID
}

export const OpenEventChatButton = ({ userId, evnetId }: Props) => {
  const { onOpen, setUserId, setEventId } = useChatModal()

  const handleClickOpenChat = () => {
    if (!userId) {
      alert('ログインしてください')
      return
    }

    setUserId(userId)
    setEventId(evnetId)
    onOpen()
  }

  return (
    <button
      className="fixed z-50 bottom-4 sm:bottom-10 right-4 sm:right-10 h-20 w-20 border-2 border-white rounded-full bg-slate-700 flex flex-col justify-center items-center text-white font-bold leading-4 hover:opacity-90 duration-300"
      onClick={handleClickOpenChat}
    >
      <span>質問</span>
      <span>する</span>
    </button>
  )
}
