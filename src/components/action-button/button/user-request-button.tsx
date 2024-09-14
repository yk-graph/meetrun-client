'use client'

import { Button } from '@/components/ui/button'
import { useContentModal, useLoginModal } from '@/stores'
import { FetchMatchStatusType } from '@/types'

interface UserRequestButtonProps {
  userId: string
  isLogin: boolean
  matchStatus: FetchMatchStatusType | null
}

export const UserRequestButton = ({ userId, isLogin, matchStatus }: UserRequestButtonProps) => {
  const loginModal = useLoginModal()
  const contentModal = useContentModal()

  const handleClickEntry = () => {
    if (!isLogin) {
      alert('エントリーするにはログインが必要です')
      loginModal.onOpen()
      return
    }

    // contentModal.setContent(<UserMatchRequestForm userId={userId} />)
    contentModal.setContent('aaaaa')
    contentModal.onOpen()
  }

  if (matchStatus === 'NOREQUEST') {
    return <Button onClick={handleClickEntry}>リクエストを送る</Button>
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
}
