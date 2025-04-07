'use client'

import { useState, useTransition } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import toast from 'react-hot-toast'

import { RequestMatch } from '@/actions'
import { ModalBaseContainer, ModalContentContainer } from '@/components/container'
import { Button } from '@/components/ui/button'
import { LoadingButton } from '@/components/ui/loading-button'
import { LINE_ACCOUNT_URL } from '@/constants'
import { useRunningMatchModal } from '@/stores'

export const RunningMatchModal = () => {
  // hooks
  const [isSuccess, setIsSuccess] = useState(false)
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
          setIsSuccess(true)
        })
        .catch((error) => toast.error(error.message))
        .finally(() => onClose())
    })
  }

  return (
    <ModalBaseContainer isOpen={isOpen} onClose={onClose}>
      {isSuccess ? (
        <ModalContentContainer title="エントリーありがとうございます！">
          <div className="flex flex-col items-center justify-center gap-y-8">
            <p className="text-sm text-stone-500">
              QRコードを読み込むか、「LINEを開く」ボタンを押してLINEを起動してください
            </p>
            <Image width={160} height={160} src={'/image/common/meetrun-line.png'} alt="QR" />
            <Button>
              <Link href={LINE_ACCOUNT_URL} target="_blank" rel="noopener noreferrer">
                LINEを開く
              </Link>
            </Button>
          </div>
        </ModalContentContainer>
      ) : (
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
            <p className="text-sm text-stone-500">
              リクエストボタンを押すと、LINE公式アカウントのQRコードが表示されます
            </p>
            <p className="text-sm text-stone-500">今後の流れなどはLINE公式アカウントよりご案内させていただきます</p>
          </div>
        </ModalContentContainer>
      )}
    </ModalBaseContainer>
  )
}
