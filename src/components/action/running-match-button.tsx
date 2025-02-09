'use client'

import { cn } from '@/lib/utils'
import { useLoginModal } from '@/stores'

interface Props {
  text: string
  isLogin: boolean
  className?: string
}

export const RunningMatchButton = ({ text, isLogin, className }: Props) => {
  const { onOpen } = useLoginModal()

  const handleClick = () => {
    if (isLogin) {
      alert('実装中')
    } else {
      alert('ログインしてください')
      onOpen()
    }
  }

  return (
    <button
      className={cn(
        'flex flex-col justify-center items-center py-2 px-6 text-sm font-hPro6 bg-black/90 text-white shadow-lg shadow-slate-900/50 rounded-md',
        className && className,
      )}
      onClick={handleClick}
    >
      {text}
    </button>
  )
}
