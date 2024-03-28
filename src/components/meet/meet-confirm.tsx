'use client'

import { useRouter } from 'next/navigation'
import { useTransition } from 'react'
import { toast } from 'react-hot-toast'

import { createMeet } from '@/actions/meet'
import { ModalFormHeading } from '@/components/post'
import { Button } from '@/components/ui/button'
import { useDateTime } from '@/hooks'
import { useMeetModal } from '@/stores'
import { Post } from '@/types/post'

interface MeetConfirmProps {
  userId: string
  post: Post
}

const MeetConfirm = ({ userId, post }: MeetConfirmProps) => {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const meetModal = useMeetModal()
  const { exchangeJaDate } = useDateTime()

  const handleClickSubmit = () => {
    startTransition(() => {
      createMeet({
        userId,
        postId: post.id,
      })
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
    <div className="flex flex-col items-center gap-8">
      <ModalFormHeading
        label=""
        title="参加を確定しますか？"
        description={
          <div className="flex flex-col items-center gap-1">
            <p className="text-slate-500 font-bold">
              {exchangeJaDate({ date: post.startDate })}~ @{post.place}
            </p>
            <p className="text-slate-500 font-bold">{post.title}</p>
            <p className="text-slate-500 text-center mt-2">
              確定した情報の詳細を見たい場合は
              <br />
              メニューから「エントリーした運動」
              <br />
              をクリックして確認してください
            </p>
          </div>
        }
      />

      <div className="flex justify-center items-center gap-4">
        <Button disabled={isPending} onClick={handleClickSubmit}>
          確定する
        </Button>
      </div>
    </div>
  )
}

export default MeetConfirm
