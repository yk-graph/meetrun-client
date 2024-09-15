'use client'

import { useRouter } from 'next/navigation'
import { startTransition } from 'react'
import toast from 'react-hot-toast'

import { updateMatchStatus } from '@/actions/match'
import { Button } from '@/components/ui/button'
import { ActionsReturnType } from '@/types'

interface MatchRejectButtonProps {
  senderId: string
  receiverId: string
}

export const MatchRejectButton = ({ senderId, receiverId }: MatchRejectButtonProps) => {
  const router = useRouter()

  const handleClickUpdateMatchStatus = () => {
    startTransition(() => {
      updateMatchStatus({
        senderId,
        receiverId,
        status: 'REJECTED',
      })
        .then((res: ActionsReturnType) => {
          if (res.success) {
            toast.success(res.message)
            router.refresh()
          } else {
            toast.error(res.message)
            router.refresh()
          }
        })
        .catch(() => toast.error('エラーが発生しました。時間をおいて再度お試しください'))
    })
  }

  return (
    <Button size={'sm'} variant={'secondary'} onClick={handleClickUpdateMatchStatus}>
      保留
    </Button>
  )
}
