'use client'

import { MatchStatus } from '@prisma/client'

import { UserMatchRequestForm } from '@/components/form'
import { Button } from '@/components/ui/button'
import { useContentModal, useLoginModal } from '@/stores'
import { CurrentUserType, FetchUserType } from '@/types'

interface MatchRequestButtonProps {
  targetUser: FetchUserType
  currentUser: CurrentUserType | null
  matchStatus: MatchStatus | null
}

export const MatchRequestButton = ({ targetUser, currentUser, matchStatus }: MatchRequestButtonProps) => {
  const loginModal = useLoginModal()
  const contentModal = useContentModal()

  const handleClickMatchRequest = () => {
    if (!currentUser) {
      alert('エントリーするにはログインが必要です')
      loginModal.onOpen()
      return
    }

    contentModal.setContent(<UserMatchRequestForm sender={currentUser} receiver={targetUser} />)
    contentModal.onOpen()
  }

  if (matchStatus === 'PENDING') {
    return <Button disabled>リクエスト中</Button>
  }

  if (matchStatus === 'APPROVED') {
    return <Button disabled>リクエスト承認済み</Button>
  }

  if (matchStatus === 'REJECTED') {
    return <Button disabled>リクエスト済み</Button>
  }

  return <Button onClick={handleClickMatchRequest}>リクエストを送る</Button>
}
