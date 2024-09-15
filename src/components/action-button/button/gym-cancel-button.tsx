'use client'

import { useRouter } from 'next/navigation'
import { startTransition } from 'react'
import toast from 'react-hot-toast'

import { deleteGymEntry } from '@/actions/gyms'
import { Button } from '@/components/ui/button'
import { ActionsReturnType } from '@/types'

interface GymCancelButtonProps {
  gymId: string
  className?: string
}

export const GymCancelButton = ({ gymId, className }: GymCancelButtonProps) => {
  const router = useRouter()

  const handleClickCancel = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault()

    startTransition(() => {
      deleteGymEntry(gymId)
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
    <Button size={'sm'} variant={'outline'} className={className} onClick={handleClickCancel}>
      キャンセル
    </Button>
  )
}
