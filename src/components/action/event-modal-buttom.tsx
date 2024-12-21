'use client'

import { Button } from '@/components/ui/button'
import { EventSearchParams } from '@/types/event'

export const EventModalButtom = ({ searchParams }: EventSearchParams) => {
  return (
    <Button size={'sm'} variant={'transparent'}>
      条件を変更して検索
    </Button>
  )
}
