'use client'

import { useRouter } from 'next/navigation'
import { useTransition } from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'react-hot-toast'

import { postMatchRequest } from '@/actions/match'
import { FormContainer } from '@/components/container'
import { Button } from '@/components/ui/button'
import { Form } from '@/components/ui/form'
import { useContentModal } from '@/stores'
import { ActionsReturnType, CurrentUserType, FetchUserType } from '@/types'

interface UserMatchRequestFormProps {
  sender: CurrentUserType
  receiver: FetchUserType
}

export const UserMatchRequestForm = ({ sender, receiver }: UserMatchRequestFormProps) => {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const { onClose } = useContentModal()
  const form = useForm()

  const onSubmit = () => {
    startTransition(() => {
      postMatchRequest(receiver.id)
        .then((res: ActionsReturnType) => {
          if (res.success) {
            return {
              sender,
              receiver,
              message: res.message,
            }
          } else {
            throw res.message
          }
        })
        .then(({ sender, receiver, message }) => {
          fetch('/api/email/new-match-request', {
            method: 'POST',
            body: JSON.stringify({
              senderId: sender.id,
              senderName: sender.name,
              receiverId: receiver.id,
              receiverName: receiver.name,
              receiverEmail: receiver.email,
            }),
          })
          toast.success(message)
        })
        .catch((error: string) => toast.error(error))
        .finally(() => {
          onClose()
          router.refresh()
        })
    })
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <FormContainer
          title="リクエストを送る"
          footer={
            <div className="flex gap-4">
              <Button variant={'secondary'} type={'reset'} onClick={onClose}>
                閉じる
              </Button>
              <Button disabled={form.formState.disabled || isPending} type="submit">
                リクエストを送る
              </Button>
            </div>
          }
        >
          <div className="space-y-2">
            <div className="space-y-1 text-sm">
              <h3 className="text-sm text-slate-500 font-bold">リクエスト後の流れについて</h3>
              <p>■ リクエストが承認されるまで今しばらくお待ち下さい。</p>
              <p>■ 承認後、MeetRun運営・リクエストしたユーザー・承認したユーザーが利用できるチャットに招待します。</p>
              <p>■ 具体的な場所や日時はチャット内のメッセージにて決めていただきます。</p>
            </div>
            <div className="space-y-1 text-sm">
              <h3 className="text-sm text-slate-500 font-bold">リクエストの取り下げについて</h3>
              <p>
                ■{' '}
                <span className="underline cursor-pointer" onClick={() => router.push('/account/request')}>
                  こちらのページ
                </span>
                から現在のステータスの確認やリクエストの取り下げができます。
              </p>
            </div>
          </div>
        </FormContainer>
      </form>
    </Form>
  )
}
