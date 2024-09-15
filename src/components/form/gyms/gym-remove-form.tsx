'use client'

import { useRouter } from 'next/navigation'
import { useTransition } from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'react-hot-toast'

// import { deleteGymMember } from '@/actions/members'
import { FormContainer } from '@/components/container'
import { Button } from '@/components/ui/button'
import { Form } from '@/components/ui/form'
import { useContentModal } from '@/stores'
import { ActionsReturnType } from '@/types'

interface GymRemoveFormProps {
  gymId: string
  gymName: string
}

export const GymRemoveForm = ({ gymId, gymName }: GymRemoveFormProps) => {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const { onClose } = useContentModal()
  const form = useForm()

  const onSubmit = () => {
    // startTransition(() => {
    //   deleteGymMember(gymId)
    //     .then((res: ActionsReturnType) => {
    //       if (res.success) {
    //         toast.success(res.message)
    //         onClose()
    //         router.refresh()
    //       } else {
    //         toast.error(res.message)
    //       }
    //     })
    //     .catch(() => toast.error('エラーが発生しました。時間をおいて再度お試しください'))
    // })
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <FormContainer
          title="ジムを退会する"
          footer={
            <div className="flex gap-4">
              <Button variant={'secondary'} type={'reset'} onClick={onClose}>
                閉じる
              </Button>
              <Button disabled={form.formState.disabled || isPending} type="submit">
                退会する
              </Button>
            </div>
          }
        >
          <div className="space-y-4 h-full max-h-80 py-2 overflow-y-scroll">
            <div className="pb-2 border-b border-slate-300 space-y-0.5">
              <h3 className="text-sm text-slate-500 font-bold">ジム名</h3>
              <p className="text-sm font-bold">MeetRun{gymName}</p>
            </div>
            <div className="pb-2 border-b border-slate-300 space-y-0.5">
              <h3 className="text-sm text-slate-500 font-bold">ご確認</h3>
              <p className="text-sm">
                ■ ジムを退会すると、現在エントリーされているジムのプログラムもキャンセル扱いとなります。
                <br />
                退会に際してジムのプログラムのキャンセル料金が発生する場合がありますので、ご注意ください。
              </p>
            </div>
          </div>
        </FormContainer>
      </form>
    </Form>
  )
}
