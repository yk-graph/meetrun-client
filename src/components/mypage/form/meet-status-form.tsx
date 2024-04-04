'use client'

import { useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { toast } from 'react-hot-toast'

import { updateMeetStatusToCancel } from '@/actions/meet'
import { FormWrapper } from '@/components/mypage'
import { Button } from '@/components/ui/button'
import { useMeetModal } from '@/stores'

interface MeetStatusFormProps {
  postId: string
}

const MeetStatusForm = ({ postId }: MeetStatusFormProps) => {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const meetModal = useMeetModal()

  const onSubmit = () => {
    startTransition(() => {
      updateMeetStatusToCancel(postId)
        .then((data) => {
          if (data.error) {
            toast.error(data.error)
          }
          if (data.success) {
            toast.success(data.success)
            meetModal.onClose()
            router.refresh()
          }
        })
        .catch(() => toast.error('エラーが発生しました。時間をおいて再度お試しください'))
    })
  }

  return (
    <FormWrapper headerLabel="キャンセルしますか">
      <div className="flex flex-col items-center space-y-8">
        <p className="font-bold text-slate-500">「確定する」ボタンでキャンセルが確定します</p>

        {/* EntryButton */}
        <div className="flex justify-center gap-4">
          <Button disabled={isPending} size="sm" variant="outline" onClick={meetModal.onClose}>
            キャンセル
          </Button>
          <Button disabled={isPending} size="sm" onClick={onSubmit}>
            確定する
          </Button>
        </div>
      </div>
    </FormWrapper>
  )
}

export default MeetStatusForm
