'use client'

import { useRouter } from 'next/navigation'
import { startTransition } from 'react'
import toast from 'react-hot-toast'

import { updateMatchStatus } from '@/actions'
import { Button } from '@/components/ui/button'

interface Props {
  matchId: string
  status: boolean
}

export const MatchStatusButton = ({ matchId, status }: Props) => {
  const router = useRouter()

  const handleChangeStatus = () => {
    startTransition(() => {
      updateMatchStatus(matchId, status)
        .then((result) => {
          if (!result.success) {
            throw new Error(result.error)
          }

          router.refresh()
          toast.success(result.data)
        })
        .catch((error) => {
          toast.error(error.message)
        })
    })
  }

  return (
    <Button size={'sm'} variant={status ? 'outline' : 'default'} onClick={handleChangeStatus}>
      {status ? 'マッチ済' : '未承認'}
    </Button>
  )
}
