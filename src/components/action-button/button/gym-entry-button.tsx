'use client'

import { Gym } from '@prisma/client'

import { GymEntryForm } from '@/components/form'
import { Button } from '@/components/ui/button'
import { useGymModal, useLoginModal } from '@/stores'

interface GymEntryButtonProps {
  gym: Gym
  isLogin: boolean
}

export const GymEntryButton = ({ gym, isLogin }: GymEntryButtonProps) => {
  const loginModal = useLoginModal()
  const gymModal = useGymModal()

  const handleClickEntry = () => {
    if (!isLogin) {
      alert('ジムに入会するにはログインが必要です')
      loginModal.onOpen()
      return
    }

    gymModal.setContent(<GymEntryForm gymId={gym.id} gymName={gym.name} />)
    gymModal.onOpen()
  }

  return (
    <Button variant={'outline'} onClick={handleClickEntry}>
      ジムに入会する
    </Button>
  )
}
