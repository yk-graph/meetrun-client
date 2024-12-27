'use client'

import { Event } from '@prisma/client'
import { useRouter } from 'next/navigation'
import { useTransition } from 'react'
import toast from 'react-hot-toast'

import { createEntry } from '@/actions'
import { Button } from '@/components/ui/button'
import { RESPONSE_MESSAGE } from '@/constants'
import { useConfetti, useEntryModal } from '@/stores'

interface Props {
  userId: string
  event: Event
  entryId?: number
  text?: string
  variant?: 'default' | 'transparent' | 'outline'
}

export const EntryEventButton = ({ userId, event, entryId, text = 'エントリー', variant = 'transparent' }: Props) => {
  const router = useRouter()
  const confetti = useConfetti()
  const [isPending, startTransition] = useTransition()
  const entryModal = useEntryModal()

  const handleClickEntry = () => {
    startTransition(() => {
      createEntry(event.id, userId, entryId)
        .then((res) => {
          if (!res.success) {
            toast.error(res.error)
            throw new Error()
          }

          router.refresh()
          toast.success(`${text}しました！`)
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
    <Button size={'sm'} variant={variant} onClick={handleClickEntry} disabled={isPending}>
      {text}
    </Button>
  )
}
