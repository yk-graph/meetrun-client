'use client'

import { MatchStatus } from '@prisma/client'

import { UserMatchRequestForm } from '@/components/form'
import { Button } from '@/components/ui/button'
import { useContentModal, useLoginModal } from '@/stores'

interface UserRequestButtonProps {
  targetUserId: string
  isLogin: boolean
  matchStatus: MatchStatus | null
}

export const UserRequestButton = ({ targetUserId, isLogin, matchStatus }: UserRequestButtonProps) => {
  const loginModal = useLoginModal()
  const contentModal = useContentModal()

  const handleClickEntry = () => {
    if (!isLogin) {
      alert('エントリーするにはログインが必要です')
      loginModal.onOpen()
      return
    }

    contentModal.setContent(<UserMatchRequestForm targetUserId={targetUserId} />)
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

  return <Button onClick={handleClickEntry}>リクエストを送る</Button>
}
