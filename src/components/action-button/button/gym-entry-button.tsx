'use client'

import { Gym } from '@prisma/client'

import { GymEntryForm } from '@/components/form'
import { Button } from '@/components/ui/button'
import { useContentModal, useLoginModal } from '@/stores'
import { CurrentUserType } from '@/types'

interface GymEntryButtonProps {
  gym: Gym
  currentUser: CurrentUserType | null
  isRequesting: boolean
}

export const GymEntryButton = ({ gym, currentUser, isRequesting }: GymEntryButtonProps) => {
  const loginModal = useLoginModal()
  const contentModal = useContentModal()

  const handleClickEntry = () => {
    if (!currentUser) {
      alert('エントリーするにはログインが必要です')
      loginModal.onOpen()
      return
    }

    contentModal.setContent(<GymEntryForm gym={gym} currentUser={currentUser} />)
    contentModal.onOpen()
  }

  return (
    <Button size={'sm'} variant={'outline'} onClick={handleClickEntry} disabled={isRequesting}>
      {isRequesting ? 'エントリー中' : 'エントリーする'}
    </Button>
  )
}
