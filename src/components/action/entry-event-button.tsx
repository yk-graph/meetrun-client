'use client'

import { useRouter } from 'next/navigation'
import { useTransition } from 'react'
import toast from 'react-hot-toast'

import { createEntry } from '@/actions'
import { Button } from '@/components/ui/button'
import { RESPONSE_MESSAGE } from '@/constants'
import { useConfetti, useEntryModal } from '@/stores'
import { EventResult } from '@/types'

interface Props {
  userId: string
  event: EventResult
}

export const EntryEventButton = ({ userId, event }: Props) => {
  const router = useRouter()
  const confetti = useConfetti()
  const [isPending, startTransition] = useTransition()
  const entryModal = useEntryModal()

  const handleClickEntry = () => {
    startTransition(() => {
      createEntry(event.id, userId)
        .then((res) => {
          if (!res.success) {
            toast.error(res.error)
            throw new Error()
          }

          router.refresh()
          toast.success('エントリーしました！')
          confetti.onOpen()
        })
        .catch(() => {
          toast.error(RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR)
          router.refresh()
        })
        .finally(() => {
          entryModal.onClose()
        })
    })
  }

  return (
    <Button size={'sm'} variant={'transparent'} onClick={handleClickEntry} disabled={isPending}>
      エントリー
    </Button>
  )
}
