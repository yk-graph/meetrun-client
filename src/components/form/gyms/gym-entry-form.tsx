'use client'

import { useRouter } from 'next/navigation'
import { useTransition } from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'react-hot-toast'

import { postGymEntry } from '@/actions/gyms'
import { FormContainer } from '@/components/container'
import { Button } from '@/components/ui/button'
import { Form } from '@/components/ui/form'
import { useGymModal } from '@/stores'
import { ActionsReturnType } from '@/types'

interface GymEntryFormProps {
  gymId: string
  gymName: string
}

export const GymEntryForm = ({ gymId, gymName }: GymEntryFormProps) => {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const { onClose } = useGymModal()
  const form = useForm()

  const onSubmit = () => {
    startTransition(() => {
      postGymEntry(gymId)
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

  const handleClick = () => {
    onClose()
    router.push('/account/profile')
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <FormContainer
          title="ジムに入会する"
          footer={
            <div className="flex gap-4">
              <Button variant={'secondary'} type={'reset'} onClick={onClose}>
                閉じる
              </Button>
              <Button disabled={form.formState.disabled || isPending} type="submit">
                入会する
              </Button>
            </div>
          }
        >
          <div className="space-y-4 h-full max-h-80 py-2 overflow-y-scroll">
            <div className="pb-2 border-b border-slate-300 space-y-0.5">
              <h3 className="text-sm text-slate-500 font-bold">ジム名</h3>
              <p className="text-sm font-bold">{gymName}</p>
            </div>
            <div className="pb-2 border-b border-slate-300 space-y-0.5">
              <h3 className="text-sm text-slate-500 font-bold">ご案内</h3>
              <p className="text-sm">■ ジムへの入会は無料です。</p>
              <p className="text-sm">
                ■ 退会する場合は
                <span className="underline cursor-pointer" onClick={handleClick}>
                  マイページ
                </span>
                のページから「退会する」ボタンを押してください
              </p>
            </div>
          </div>
        </FormContainer>
      </form>
    </Form>
  )
}
