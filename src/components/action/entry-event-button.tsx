'use client'

import { Event } from '@prisma/client'
import { useRouter } from 'next/navigation'
import { useTransition } from 'react'
import toast from 'react-hot-toast'

import { createEntry } from '@/actions'
import { Button } from '@/components/ui/button'
import { RESPONSE_MESSAGE } from '@/constants'
import { useConfetti, useEntryModal } from '@/stores'
import { PostEntryReturnType } from '@/types'

interface Props {
  userId: string
  event: Event
  entryId?: number
  variant?: 'default' | 'transparent' | 'outline'
}

export const EntryEventButton = ({ userId, event, entryId, variant = 'transparent' }: Props) => {
  const router = useRouter()
  const confetti = useConfetti()
  const [isPending, startTransition] = useTransition()
  const entryModal = useEntryModal()

  const handleClickEntry = () => {
    startTransition(() => {
      // 1. エントリー処理
      createEntry(event.id, userId, entryId)
        .then((res) => {
          if (!res.success) {
            throw new Error(res.error)
          }
          return res.data
        })
        .then((res: PostEntryReturnType) => {
          // 2. エントリー成功したらプログラム作成者に対してメールを送信
          fetch('/api/send/entry', {
            method: 'POST',
            body: JSON.stringify({
              ...res,
            }),
          })

          router.refresh()
          toast.success('エントリーしました！')
          confetti.onOpen()
        })
        .catch((error) => {
          if (error.message) {
            toast.error(error.message)
          } else {
            toast.error(RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR)
          }
          router.refresh()
        })
        .finally(() => {
          entryModal.onClose()
        })
    })
  }

  return (
    <Button size={'sm'} variant={variant} onClick={handleClickEntry} disabled={isPending}>
      エントリー
    </Button>
  )
}
