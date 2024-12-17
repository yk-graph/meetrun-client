'use client'

import { useRouter } from 'next/navigation'
import { useTransition } from 'react'

import { zodResolver } from '@hookform/resolvers/zod'
import { FormProvider, useForm } from 'react-hook-form'
import toast from 'react-hot-toast'

import { createEvents } from '@/actions'
import { Button } from '@/components/ui/button'
import { RESPONSE_MESSAGE } from '@/constants'
import { useConfetti } from '@/stores'
import { EventSchema, type EventSchemaType } from '@/validations'

interface Props {
  userId: string
  gymId: string
  programId: string
  children: React.ReactNode
}

export const CreateEventProvider = ({ userId, gymId, programId, children }: Props) => {
  const [isPending, startTransition] = useTransition()
  const router = useRouter()
  const confetti = useConfetti()

  const form = useForm<EventSchemaType>({
    resolver: zodResolver(EventSchema),
    defaultValues: {
      eventData: [
        {
          calenderCode: '',
          date: new Date(),
          hour: '08',
          minute: '00',
          limit: '6',
          eventFee: '',
        },
      ],
    },
    mode: 'onChange',
  })

  const onSubmit = (values: EventSchemaType) => {
    startTransition(() => {
      createEvents(values, userId, gymId, programId)
        .then((eventResult) => {
          if (!eventResult.success) {
            toast.error(eventResult.error)
            throw new Error('Event create failed')
          }

          router.push(`/gyms/${gymId}/${programId}`)
          toast.success(`${RESPONSE_MESSAGE.EVENT_CREATE_SUCCESS}`)
          confetti.onOpen()
        })
        .catch((error) => {
          if (error.message !== 'Event create failed') {
            toast.error(RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR)
          }
          router.refresh()
        })
        .finally(() => {
          form.reset()
        })
    })
  }

  // calendarCodeが1つでも入っているオブジェクトがあればボタンを有効(disabledをfalse)にする
  const isDisabled = !form.watch().eventData.some((event) => event.calenderCode)

  return (
    <FormProvider {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        {children}

        <div className="flex items-center justify-end">
          <Button size={'sm'} type={'submit'} disabled={isDisabled || isPending}>
            この日程で登録する
          </Button>
        </div>
      </form>
    </FormProvider>
  )
}
