'use client'

import { Gym } from '@prisma/client'

import { GymRemoveForm } from '@/components/form'
import { Button } from '@/components/ui/button'
import { useGymModal } from '@/stores'

interface GymRemoveButtonProps {
  gym: Gym
}

export const GymRemoveButton = ({ gym }: GymRemoveButtonProps) => {
  const gymModal = useGymModal()

  const handleClickRemove = () => {
    gymModal.setContent(<GymRemoveForm gymId={gym.id} gymName={gym.name} />)
    gymModal.onOpen()
  }

  return (
    <Button variant={'outline'} onClick={handleClickRemove}>
      ジムを退会する
    </Button>
  )
}
