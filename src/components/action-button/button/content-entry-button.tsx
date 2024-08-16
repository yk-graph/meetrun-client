'use client'

import { Content, ContentDate } from '@prisma/client'

import { ContentEntryForm } from '@/components/form'
import { Button } from '@/components/ui/button'
import { useDate } from '@/hooks'
import { useContentModal, useLoginModal } from '@/stores'

interface ContentEntryButtonProps {
  content: Content
  contentDate: ContentDate
  isLogin: boolean
  isFirstEntry: boolean
}

export const ContentEntryButton = ({ content, contentDate, isLogin, isFirstEntry }: ContentEntryButtonProps) => {
  const loginModal = useLoginModal()
  const contentModal = useContentModal()
  const { convertJstDate } = useDate()

  const { id: contentId, title, price } = content
  const { id: contentDateId, date, body } = contentDate
  const description = body ? `${convertJstDate({ date })} in ${body}` : convertJstDate({ date })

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

  return <Button onClick={handleClickEntry}>エントリー</Button>
}
