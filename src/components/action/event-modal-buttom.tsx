'use client'

import { Button } from '@/components/ui/button'
import { useEventModal } from '@/stores'
import { EventSearchParams } from '@/types'

export const EventModalButtom = ({ searchParams }: EventSearchParams) => {
  const { onOpen } = useEventModal()

  return (
    <Button size={'sm'} variant={'transparent'} onClick={() => onOpen()}>
      条件を変更して検索
    </Button>
  )
}
