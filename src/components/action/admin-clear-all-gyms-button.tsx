'use client'

import { Button } from '@/components/ui/button'
import { useSelectedGymStore } from '@/stores'

export const AdminClearAllGymsButton = () => {
  const { clearAllGyms } = useSelectedGymStore()

  const handleClickClearAll = () => {
    clearAllGyms()
  }

  return (
    <Button size={'sm'} variant={'outline'} onClick={handleClickClearAll}>
      一括解除
    </Button>
  )
}
