'use client'

import { Button } from '@/components/ui/button'
import { useContentModal, useLoginModal } from '@/stores'

interface ContentEntryButtonProps {
  isLogin: boolean
  isEntry: boolean
}

export const ContentEntryButton = ({ isLogin, isEntry }: ContentEntryButtonProps) => {
  const loginModal = useLoginModal()
  const contentModal = useContentModal()

  const handleClickEntry = () => {
    if (!isLogin) {
      alert('エントリーするにはログインが必要です')
      loginModal.onOpen()
      return
    }

    contentModal.setContent(<div>hogeeeeeeee</div>)
    contentModal.onOpen()
  }

  const handleClickCancel = () => {
    alert('キャンセルしますか？')
  }

  if (isEntry) {
    return (
      <Button variant={'secondary'} onClick={handleClickCancel}>
        キャンセル
      </Button>
    )
  } else {
    return <Button onClick={handleClickEntry}>エントリー</Button>
  }
}
