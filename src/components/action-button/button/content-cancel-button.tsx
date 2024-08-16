'use client'

import { useRouter } from 'next/navigation'
import toast from 'react-hot-toast'

import { deleteContentEntry } from '@/actions/contents'
import { Button } from '@/components/ui/button'
import { useContentModal } from '@/stores'
import { ActionsReturnType } from '@/types'

interface ContentCancelButtonProps {
  contentId: string
  contentDateId: number
}

export const ContentCancelButton = ({ contentId, contentDateId }: ContentCancelButtonProps) => {
  const router = useRouter()
  const { onClose } = useContentModal()

  const handleClickCancel = async () => {
    alert('キャンセルしますか？')

    await deleteContentEntry(contentId, contentDateId)
      .then((res: ActionsReturnType) => {
        if (res.success) {
          toast.success(res.message)
          onClose()
          router.refresh()
        } else {
          toast.error(res.message)
        }
      })
      .catch(() => toast.error('エラーが発生しました。時間をおいて再度お試しください'))
  }

  return (
    <Button variant={'secondary'} onClick={handleClickCancel}>
      キャンセル
    </Button>
  )
}
