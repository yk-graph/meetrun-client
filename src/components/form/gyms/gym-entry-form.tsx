'use client'

import { useRouter } from 'next/navigation'
import { useTransition } from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'react-hot-toast'

import { postGymEntry } from '@/actions/gyms'
import { FormContainer } from '@/components/container'
import { LineCodeForm } from '@/components/form'
import { Button } from '@/components/ui/button'
import { Form } from '@/components/ui/form'
import { useContentModal } from '@/stores'
import { ActionsReturnType, CurrentUserType } from '@/types'
import { Gym } from '@prisma/client'

interface GymEntryFormProps {
  gym: Gym
  currentUser: CurrentUserType
}

export const GymEntryForm = ({ gym, currentUser }: GymEntryFormProps) => {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const { onClose, setContent } = useContentModal()
  const form = useForm()

  const onSubmit = () => {
    startTransition(() => {
      postGymEntry(gym.id)
        .then((res: ActionsReturnType) => {
          if (res.success) {
            toast.success(res.message)
            // setContent(<LineCodeForm />)
            return currentUser
          } else {
            throw res.message
          }
        })
        .then((currentUser) =>
          fetch('/api/email/new-entry-gym', {
            method: 'POST',
            body: JSON.stringify({
              userId: currentUser.id,
              userName: currentUser.name,
              userEmail: currentUser.email,
              gymId: gym.id,
              gymName: gym.name,
            }),
          })
        )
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
              <p className="font-bold">ランニング in MeetRun{gym.name}</p>
            </div>
            <hr className="text-slate-300" />
            <div className="space-y-1 text-sm">
              <h3 className="text-sm text-slate-500 font-bold">日時について</h3>
              <p>
                ■
                ジムの運営スタッフからMeetRunのLINE公式アカウントでご連絡をさせていただきますので、今しばらくお待ち下さい
              </p>
              <p>■ ジムの運営スタッフと双方のご都合をいい日程を決めていただきます</p>
            </div>
            <hr className="text-slate-300" />
            <div className="space-y-1 text-sm">
              <h3 className="text-slate-500 font-bold">費用について</h3>
              <p>■ 初回は無料で、2回目以降の参加の場合は1回あたり1,000円が必要になります</p>
              <p>■ お支払いはプログラム当日にジムの運営スタッフに直接お支払いください</p>
            </div>
            <hr className="text-slate-300" />
            <div className="space-y-1 text-sm">
              <h3 className="text-slate-500 font-bold">集合場所について</h3>
              <p>
                ■{' '}
                <span className="underline cursor-pointer" onClick={onClose}>
                  こちら
                </span>
                のページの「アクセス」の項目からご確認ください
              </p>
              <p>■ 具体的な集合場所の詳細はMeetRunのLINE公式アカウントからお伝えいたします</p>
            </div>
          </div>
        </FormContainer>
      </form>
    </Form>
  )
}
