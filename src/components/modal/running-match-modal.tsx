'use client'

import { useTransition } from 'react'
import toast from 'react-hot-toast'

import { RequestMatch } from '@/actions'
import { ModalBaseContainer, ModalContentContainer } from '@/components/container'
import { Button } from '@/components/ui/button'
import { LoadingButton } from '@/components/ui/loading-button'
import { LINE_ACCOUNT_URL } from '@/constants'
import { useRunningMatchModal } from '@/stores'

export const RunningMatchModal = () => {
  // hooks
  const { isOpen, onClose, userId, targetId } = useRunningMatchModal()
  const [isPending, startTransition] = useTransition()

  const handleEntry = () => {
    if (!userId || !targetId) {
      toast.error('エラーが発生しました。画面をリロードして再度お試しください')
      return
    }

    startTransition(() => {
      RequestMatch(userId, targetId)
        .then((res) => {
          if (!res.success) {
            throw new Error(res.error)
          }
          toast.success(res.data)
          window.open(LINE_ACCOUNT_URL, '_blank', 'noopener,noreferrer')
        })
        .catch((error) => toast.error(error.message))
        .finally(() => onClose())
    })
  }

  return (
    <ModalBaseContainer isOpen={isOpen} onClose={onClose}>
      <ModalContentContainer
        title="一緒に走るリクエストを送る"
        footerContents={
          <>
            <Button variant={'ghost'} onClick={onClose}>
              キャンセル
            </Button>
            <LoadingButton loading={isPending} onClick={handleEntry}>
              リクエスト
            </LoadingButton>
          </>
        }
      >
        <div className="-mt-2 space-y-2">
          <p className="text-sm text-stone-500">リクエストボタンを押すと、LINE公式アカウントのQRコードが表示されます</p>
          <p className="text-sm text-stone-500">今後の流れなどはプログラム提供者とLINEでやり取りしてください</p>
        </div>
      </ModalContentContainer>
    </ModalBaseContainer>
  )
}
