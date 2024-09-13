'use client'

import { Gym } from '@prisma/client'

import { GymEntryForm } from '@/components/form'
import { Button } from '@/components/ui/button'
import { useContentModal, useLoginModal } from '@/stores'

interface GymEntryButtonProps {
  gym: Gym
  isLogin: boolean
  isRequesting: boolean
}

export const GymEntryButton = ({ gym, isLogin, isRequesting }: GymEntryButtonProps) => {
  const loginModal = useLoginModal()
  const { setContent, onOpen } = useContentModal()

  const handleClickEntry = () => {
    if (!isLogin) {
      alert('エントリーするにはログインが必要です')
      loginModal.onOpen()
      return
    }

    setContent(<GymEntryForm gymId={gym.id} gymName={gym.name} />)
    onOpen()
  }

  return (
    <Button size={'sm'} variant={'outline'} onClick={handleClickEntry} disabled={isRequesting}>
      {isRequesting ? '参加リクエスト中' : '参加リクエストを送る'}
    </Button>
  )
}
