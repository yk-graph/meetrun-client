'use client'

import { useRouter } from 'next/navigation'
import { useTransition } from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'react-hot-toast'

import { postContentEntry } from '@/actions/contents'
import { FormContainer } from '@/components/container'
import { Button } from '@/components/ui/button'
import { Form } from '@/components/ui/form'
import { useContentModal } from '@/stores'
import { ActionsReturnType } from '@/types'

interface ContentEntryFormProps {
  contentId: string
  contentDateId: number
  description: string
  title: string
  price: number
  isFreeTrialAtFirstTime: boolean
}

export const ContentEntryForm = ({
  contentId,
  contentDateId,
  description,
  title,
  price,
  isFreeTrialAtFirstTime,
}: ContentEntryFormProps) => {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const { onClose } = useContentModal()
  const form = useForm()

  const onSubmit = () => {
    startTransition(() => {
      postContentEntry(contentId, contentDateId)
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
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <FormContainer
          title="エントリーする"
          footer={
            <div className="flex gap-4">
              <Button variant={'secondary'} type={'reset'} onClick={onClose}>
                閉じる
              </Button>
              <Button disabled={form.formState.disabled || isPending} type="submit">
                エントリー
              </Button>
            </div>
          }
        >
          <div className="space-y-4 h-full max-h-80 py-2 overflow-y-scroll">
            <div className="pb-2 border-b border-slate-300 space-y-0.5">
              <h3 className="text-sm text-slate-500 font-bold">コンテンツ名</h3>
              <p className="text-sm font-bold">{title}</p>
            </div>
            <div className="pb-2 border-b border-slate-300 space-y-0.5">
              <h3 className="text-sm text-slate-500 font-bold">開催情報</h3>
              <p className="text-sm font-bold">{description}</p>
            </div>
            <div className="pb-2 border-b border-slate-300 space-y-0.5">
              <h3 className="text-sm text-slate-500 font-bold">参加費</h3>
              <p className="text-sm font-bold">{isFreeTrialAtFirstTime ? '初回無料' : price}</p>
            </div>
            <div className="pb-2 border-b border-slate-300 space-y-0.5">
              <h3 className="text-sm text-slate-500 font-bold">その他ご案内</h3>
              <p className="text-sm">
                ■ キャンセルする場合は前日までに
                <span className="underline cursor-pointer" onClick={onClose}>
                  こちら
                </span>
                のページから「キャンセル」ボタンを押してください。
              </p>
              <p className="text-sm">■ 当日のキャンセルはキャンセル料が発生する場合がございますのでご注意ください。</p>
            </div>
          </div>
        </FormContainer>
      </form>
    </Form>
  )
}
