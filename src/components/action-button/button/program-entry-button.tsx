'use client'

import { Program } from '@prisma/client'

import { ProgramEntryForm } from '@/components/form'
import { Button } from '@/components/ui/button'
import { useContentModal, useLoginModal } from '@/stores'

interface ProgramEntryButtonProps {
  program: Program
  isLogin: boolean
  isRequesting: boolean
}

export const ProgramEntryButton = ({ program, isLogin, isRequesting }: ProgramEntryButtonProps) => {
  const loginModal = useLoginModal()
  const contentModal = useContentModal()

  const handleClickEntry = () => {
    if (!isLogin) {
      alert('エントリーするにはログインが必要です')
      loginModal.onOpen()
      return
    }

    contentModal.setContent(<ProgramEntryForm programId={program.id} programTitle={program.title} />)
    contentModal.onOpen()
  }

  return (
    <Button size={'sm'} variant={'outline'} onClick={handleClickEntry} disabled={isRequesting}>
      {isRequesting ? 'エントリー中' : 'エントリーする'}
    </Button>
  )
}
