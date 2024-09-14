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
import { ActionsReturnType } from '@/types'

interface UserMatchRequestFormProps {
  targetUserId: string
}

export const UserMatchRequestForm = ({ targetUserId }: UserMatchRequestFormProps) => {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const { onClose } = useContentModal()
  const form = useForm()

  const onSubmit = () => {
    startTransition(() => {
      postMatchRequest(targetUserId)
        .then((res: ActionsReturnType) => {
          if (res.success) {
            toast.success(res.message)
            onClose()
            router.refresh()
          } else {
            toast.error(res.message)
            router.refresh()
          }
        })
        .catch(() => toast.error('エラーが発生しました。時間をおいて再度お試しください'))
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
              <h3 className="text-sm text-slate-500 font-bold">リクエストについて</h3>
              <p>■ リクエストが承認されるまで今しばらくお待ち下さい。</p>
              <p>■ リクエストが承認されましたらメッセージができるようになります。</p>
              <p>■ 具体的な場所や日時は当人同士でメッセージのやり取りをして決めてください。</p>
            </div>
          </div>
        </FormContainer>
      </form>
    </Form>
  )
}
