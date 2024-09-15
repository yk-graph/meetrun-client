'use client'

import { MatchStatus } from '@prisma/client'
import { useRouter } from 'next/navigation'
import { startTransition } from 'react'
import toast from 'react-hot-toast'

import { updateMatchStatus } from '@/actions/match'
import { Button } from '@/components/ui/button'
import { ActionsReturnType } from '@/types'
import { MatchStatusEnum } from '@/enums'

interface UpdateMatchButtonProps {
  senderId: string
  receiverId: string
  status: MatchStatus
}

export const UpdateMatchButton = ({ senderId, receiverId, status }: UpdateMatchButtonProps) => {
  const router = useRouter()

  const handleClickUpdateMatchStatus = () => {
    startTransition(() => {
      updateMatchStatus({
        senderId,
        receiverId,
        status,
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
    <Button
      size={'sm'}
      variant={status === 'REJECTED' ? 'secondary' : 'default'}
      onClick={handleClickUpdateMatchStatus}
    >
      {MatchStatusEnum[status]}
    </Button>
  )
}
