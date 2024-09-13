'use client'

import { Gym } from '@prisma/client'

import { GymProgramEntryForm } from '@/components/form'
import { Button } from '@/components/ui/button'
import { useGymModal, useLoginModal } from '@/stores'

interface GymProgramEntryButtonProps {
  gym: Gym
  isLogin: boolean
  isRequesting: boolean
}

export const GymProgramEntryButton = ({ gym, isLogin, isRequesting }: GymProgramEntryButtonProps) => {
  const loginModal = useLoginModal()
  const gymModal = useGymModal()

  const handleClickEntry = () => {
    if (!isLogin) {
      alert('ジムに入会するにはログインが必要です')
      loginModal.onOpen()
      return
    }

    gymModal.setContent(<GymProgramEntryForm gymId={gym.id} gymName={gym.name} />)
    gymModal.onOpen()
  }

  return (
    <Button size={'sm'} variant={'outline'} onClick={handleClickEntry} disabled={isRequesting}>
      {isRequesting ? 'リクエスト済み' : '参加リクエストを送る'}
    </Button>
  )
}
