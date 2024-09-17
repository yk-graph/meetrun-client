'use client'

import { useRouter } from 'next/navigation'
import { useTransition } from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'react-hot-toast'

import { postProgramEntry } from '@/actions/programs'
import { FormContainer } from '@/components/container'
import { Button } from '@/components/ui/button'
import { Form } from '@/components/ui/form'
import { useContentModal } from '@/stores'
import { ActionsReturnType } from '@/types'

interface ProgramEntryFormProps {
  programId: string
  programTitle: string
}

export const ProgramEntryForm = ({ programId, programTitle }: ProgramEntryFormProps) => {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const { onClose } = useContentModal()
  const form = useForm()

  const onSubmit = () => {
    startTransition(() => {
      postProgramEntry(programId)
        .then((res: ActionsReturnType) => {
          if (res.success) {
            toast.success(res.message)
            router.refresh()
            onClose()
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
          title="エントリーする"
          footer={
            <div className="flex gap-4">
              <Button variant={'secondary'} type={'reset'} onClick={onClose}>
                閉じる
              </Button>
              <Button disabled={form.formState.disabled || isPending} type="submit">
                エントリーする
              </Button>
            </div>
          }
        >
          <div className="space-y-2">
            <div className="space-y-1 text-sm">
              <h3 className="text-slate-500 font-bold">プログラム名</h3>
              <p className="font-bold">{programTitle}</p>
            </div>
            <hr className="text-slate-300" />
            <div className="space-y-1 text-sm">
              <h3 className="text-sm text-slate-500 font-bold">プログラム日時について</h3>
              <p>■ MeetRun運営からチャットにてご連絡をさせていただきますので、今しばらくお待ち下さい</p>
              <p>■ チャット内でプログラムの主催者と日程を決めていただきます</p>
            </div>
            <hr className="text-slate-300" />
            <div className="space-y-1 text-sm">
              <h3 className="text-slate-500 font-bold">費用について</h3>
              <p>■ お支払いはプログラム当日に直接お支払いください</p>
            </div>
          </div>
        </FormContainer>
      </form>
    </Form>
  )
}
