'use client'

import { useRouter } from 'next/navigation'
import { useTransition } from 'react'
import toast from 'react-hot-toast'

import { cancelEntry } from '@/actions'
import { Button } from '@/components/ui/button'
import { RESPONSE_MESSAGE } from '@/constants'
import { useEntryModal } from '@/stores'

interface Props {
  eventId: string
  entryId: number
  variant?: 'default' | 'transparent' | 'outline'
}

export const CancelEventButton = ({ eventId, entryId, variant = 'transparent' }: Props) => {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const entryModal = useEntryModal()

  const handleClickEntry = () => {
    startTransition(() => {
      cancelEntry(eventId, entryId)
        .then((res) => {
          if (!res.success) {
            toast.error(res.error)
            throw new Error()
          }

          router.refresh()
          toast.success('キャンセルしました')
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
      キャンセル
    </Button>
  )
}
