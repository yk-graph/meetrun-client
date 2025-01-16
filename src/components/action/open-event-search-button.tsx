'use client'

import { Button } from '@/components/ui/button'
import { useEventSearchModal } from '@/stores'

export const OpenEventSearchButton = () => {
  const { onOpen } = useEventSearchModal()

  return (
    <Button size={'sm'} variant={'transparent'} onClick={onOpen}>
      運動プログラムを探す
    </Button>
  )
}
