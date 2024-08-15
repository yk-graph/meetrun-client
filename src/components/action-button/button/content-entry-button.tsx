'use client'

import { Content, ContentDate } from '@prisma/client'

import { ContentEntryForm } from '@/components/form'
import { Button } from '@/components/ui/button'
import { useContentModal, useLoginModal } from '@/stores'

interface ContentEntryButtonProps {
  content: Content
  contentDate: ContentDate
  displayContentDate: string
  isLogin: boolean
  isEntry: boolean
  isFirstEntry: boolean
}

export const ContentEntryButton = ({
  content,
  contentDate,
  displayContentDate,
  isLogin,
  isEntry,
  isFirstEntry,
}: ContentEntryButtonProps) => {
  const loginModal = useLoginModal()
  const contentModal = useContentModal()

  const { id: contentId, title, price } = content
  const { id: contentDateId, date, body } = contentDate
  const description = body ? `${displayContentDate} in ${body}` : displayContentDate

  const handleClickEntry = () => {
    if (!isLogin) {
      alert('エントリーするにはログインが必要です')
      loginModal.onOpen()
      return
    }

    contentModal.setContent(
      <ContentEntryForm
        contentId={contentId}
        contentDateId={contentDateId}
        description={description}
        title={title}
        price={price}
        isFirstEntry={isFirstEntry}
      />
    )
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
