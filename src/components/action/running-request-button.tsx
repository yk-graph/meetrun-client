'use client'

import { useTransition } from 'react'
import { useRouter } from 'next/navigation'
import toast from 'react-hot-toast'

import { LoginForm } from '@/components/form'
import { Button } from '@/components/ui/button'
import { useAuthModal } from '@/stores'
import { RESPONSE_MESSAGE } from '@/constants'

interface Props {
  senderId?: string | null
  senderName?: string | null
  receiverId: string
  receiverName: string
}

export const RunningRequestButton = ({ senderId, senderName, receiverId, receiverName }: Props) => {
  const router = useRouter()
  const { onOpen, setContent } = useAuthModal()
  const [isPending, startTransition] = useTransition()

  const handleClickRequest = () => {
    if (!senderId) {
      alert('ログインもしくは会員登録が必要です')
      setContent(<LoginForm />)
      onOpen()
      return
    }

    startTransition(() => {
      // Adminに対してメールを送信 ToDo: 本来は 1.MatchesTableにレコードを追加 2. senderId(リクエストした側)とreceiverId(リクエスト受け取った側)に対してメールを送信
      return fetch('/api/send/request-match', {
        method: 'POST',
        body: JSON.stringify({
          senderId,
          senderName,
          receiverId,
          receiverName,
        }),
      })
        .then((res) => {
          if (!res.ok) {
            throw new Error(RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR)
          }

          router.refresh()
          toast.success(RESPONSE_MESSAGE.MATCH_SEND_SUCCESS)
        })
        .catch((error) => {
          if (error.message) {
            toast.error(error.message)
          } else {
            toast.error(RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR)
          }
          router.refresh()
        })
    })
  }

  return (
    <Button size={'sm'} onClick={handleClickRequest} disabled={isPending}>
      一緒に運動する
    </Button>
  )
}
