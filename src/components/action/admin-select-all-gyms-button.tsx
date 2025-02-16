'use client'

import { Button } from '@/components/ui/button'
import { useSelectedGymStore } from '@/stores'

interface Props {
  gymIds: string[]
}

export const AdminSelectAllGymsButton = ({ gymIds }: Props) => {
  const { selectAllGyms } = useSelectedGymStore()

  const handleClickSelectAll = () => {
    selectAllGyms(gymIds)
  }

  return (
    <Button size={'sm'} variant={'outline'} onClick={handleClickSelectAll}>
      一括選択
    </Button>
  )
}
