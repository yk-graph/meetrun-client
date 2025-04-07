'use client'

import { useState, useTransition } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import toast from 'react-hot-toast'

import { entryContent } from '@/actions'
import { ModalBaseContainer, ModalContentContainer } from '@/components/container'
import { Button } from '@/components/ui/button'
import { LoadingButton } from '@/components/ui/loading-button'
import { LINE_ACCOUNT_URL } from '@/constants'
import { useEntryContentModal } from '@/stores'

export const EntryContentModal = () => {
  // hooks
  const [isSuccess, setIsSuccess] = useState(false)
  const { isOpen, onClose, userId, content } = useEntryContentModal()
  const [isPending, startTransition] = useTransition()

  const handleEntry = () => {
    if (!userId || !content) {
      toast.error('エラーが発生しました。画面をリロードして再度お試しください')
      return
    }

    startTransition(() => {
      entryContent(userId, content.id)
        .then((res) => {
          if (!res.success) {
            throw new Error(res.error)
          }
          toast.success(res.data)
          setIsSuccess(true)
        })
        .catch((error) => toast.error(error.message))
    })
  }

  return (
    <ModalBaseContainer isOpen={isOpen} onClose={onClose}>
      {isSuccess ? (
        <ModalContentContainer
          title="このプログラムにエントリーする"
          footerContents={
            <>
              <Button variant={'ghost'} onClick={onClose}>
                キャンセル
              </Button>
              <LoadingButton loading={isPending} onClick={handleEntry}>
                エントリーする
              </LoadingButton>
            </>
          }
        >
          <div className="-mt-2 space-y-2">
            <p className="text-sm text-stone-500">
              エントリーボタンを押すと、LINE公式アカウントのQRコードが表示されます
            </p>
            <p className="text-sm text-stone-500">今後の流れなどはプログラム提供者とLINEでやり取りしてください！</p>
          </div>
        </ModalContentContainer>
      ) : (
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
      )}
    </ModalBaseContainer>
  )
}
