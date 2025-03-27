'use client'

import { cn } from '@/lib/utils'
import { useLoginModal, useRunningMatchModal } from '@/stores'

interface Props {
  text: string
  isLogin: boolean
  userId?: string
  targetId: string
  className?: string
}

export const RunningMatchButton = ({ text, isLogin, userId, targetId, className }: Props) => {
  const matchModal = useRunningMatchModal()
  const loginModal = useLoginModal()

  const handleOpenMatchModal = () => {
    if (!isLogin || !userId) {
      alert('エントリーにはログインが必要です')
      loginModal.onOpen()
    } else {
      matchModal.onOpen()
      matchModal.setUserId(userId)
      matchModal.setTargetId(targetId)
    }
  }

  return (
    <button
      className={cn(
        'flex flex-col justify-center items-center py-2 px-6 text-sm font-hPro6 bg-black/90 text-white shadow-lg shadow-slate-900/50 rounded-md',
        className && className,
      )}
      onClick={handleOpenMatchModal}
    >
      {text}
    </button>
  )
}
