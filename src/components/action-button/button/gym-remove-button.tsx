'use client'

import { Gym } from '@prisma/client'

import { GymRemoveForm } from '@/components/form'
import { Button } from '@/components/ui/button'
import { useContentModal } from '@/stores'

interface GymRemoveButtonProps {
  gym: Gym
}

export const GymRemoveButton = ({ gym }: GymRemoveButtonProps) => {
  const { onOpen, setContent } = useContentModal()

  const handleClickRemove = () => {
    setContent(<GymRemoveForm gymId={gym.id} gymName={gym.name} />)
    onOpen()
  }

  return (
    <Button variant={'outline'} onClick={handleClickRemove}>
      ジムを退会する
    </Button>
  )
}
