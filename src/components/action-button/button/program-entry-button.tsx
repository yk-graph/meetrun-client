'use client'

import { Program } from '@prisma/client'

import { ProgramEntryForm } from '@/components/form'
import { Button } from '@/components/ui/button'
import { useContentModal, useLoginModal } from '@/stores'
import { CurrentUserType } from '@/types'

interface ProgramEntryButtonProps {
  program: Program
  currentUser: CurrentUserType | null
  isRequesting: boolean
}

export const ProgramEntryButton = ({ program, currentUser, isRequesting }: ProgramEntryButtonProps) => {
  const loginModal = useLoginModal()
  const contentModal = useContentModal()

  const handleClickEntry = () => {
    if (!currentUser) {
      alert('エントリーするにはログインが必要です')
      loginModal.onOpen()
      return
    }

    contentModal.setContent(<ProgramEntryForm program={program} currentUser={currentUser} />)
    contentModal.onOpen()
  }

  return (
    <Button size={'sm'} variant={'outline'} onClick={handleClickEntry} disabled={isRequesting}>
      {isRequesting ? 'エントリー中' : 'エントリーする'}
    </Button>
  )
}
