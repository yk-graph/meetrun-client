'use client'

import { useRouter } from 'next/navigation'
import { startTransition } from 'react'
import toast from 'react-hot-toast'

import { updateMatchStatus } from '@/actions/match'
import { Button } from '@/components/ui/button'
import { ActionsReturnType } from '@/types'

interface MatchApproveButtonProps {
  senderId: string
  receiverId: string
}

export const MatchApproveButton = ({ senderId, receiverId }: MatchApproveButtonProps) => {
  const router = useRouter()

  const handleClickUpdateMatchStatus = () => {
    startTransition(() => {
      updateMatchStatus({
        senderId,
        receiverId,
        status: 'APPROVED',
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
    <Button size={'sm'} onClick={handleClickUpdateMatchStatus}>
      承認
    </Button>
  )
}
