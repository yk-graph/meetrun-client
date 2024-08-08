'use client'

import { useRouter } from 'next/navigation'
import { useTransition } from 'react'
import { toast } from 'react-hot-toast'

import { updateCoverImage } from '@/actions/profile'
import { Button } from '@/components/ui/button'
import { useEditModal } from '@/stores'
import { ActionsReturnType } from '@/types'

interface CoverImageButtonProps {
  coverImage: string | null
}

export const CoverImageButton = ({ coverImage }: CoverImageButtonProps) => {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const { onClose } = useEditModal()

  const onSubmit = () => {
    if (!coverImage) return

    startTransition(() => {
      updateCoverImage(coverImage)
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
    })
  }

  return (
    <div className="flex gap-4">
      <Button variant={'secondary'} onClick={onClose}>
        キャンセル
      </Button>
      <Button disabled={!coverImage || isPending} onClick={onSubmit}>
        変更する
      </Button>
    </div>
  )
}
