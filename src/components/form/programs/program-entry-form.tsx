'use client'

import { Program } from '@prisma/client'
import { useRouter } from 'next/navigation'
import { useTransition } from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'react-hot-toast'

import { postProgramEntry } from '@/actions/programs'
import { FormContainer } from '@/components/container'
import { Button } from '@/components/ui/button'
import { Form } from '@/components/ui/form'
import { useContentModal } from '@/stores'
import { ActionsReturnType, CurrentUserType } from '@/types'

interface ProgramEntryFormProps {
  program: Program
  currentUser: CurrentUserType
}

export const ProgramEntryForm = ({ program, currentUser }: ProgramEntryFormProps) => {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const { onClose } = useContentModal()
  const form = useForm()

  const onSubmit = () => {
    startTransition(() => {
      postProgramEntry(program.id)
        .then((res: ActionsReturnType) => {
          if (res.success) {
            return {
              user: currentUser,
              entryId: res.result,
              message: res.message,
            }
          } else {
            throw res.message
          }
        })
        .then(({ user, entryId, message }) => {
          fetch('/api/email/new-entry-program', {
            method: 'POST',
            body: JSON.stringify({
              userId: user.id,
              userName: user.name,
              userEmail: user.email,
              programId: program.id,
              programTitle: program.title,
              entryId,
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
              <p className="font-bold">{program.title}</p>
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
