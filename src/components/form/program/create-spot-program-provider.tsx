'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'next/navigation'
import { useTransition } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import toast from 'react-hot-toast'

import { createRequestProgram } from '@/actions'
import { RESPONSE_MESSAGE } from '@/constants'
import { useConfetti } from '@/stores'
import { SpotProgramSchema, type SpotProgramSchemaType } from '@/validations'

interface Props {
  creatorId: string
  gymId: string
  currentProgramIds: string[]
  children: React.ReactNode
}

export const CreateSpotProgramProvider = ({ creatorId, gymId, currentProgramIds, children }: Props) => {
  const [_, startTransition] = useTransition()
  const confetti = useConfetti()
  const router = useRouter()

  const form = useForm<SpotProgramSchemaType>({
    resolver: zodResolver(SpotProgramSchema(currentProgramIds)),
    defaultValues: {
      creatorId,
      gymId,
      type: 'SPOT',
      category: undefined,
      id: '',
      title: '',
      description: '',
      message: '',
      // imageUrl: '',
      programNotes: undefined,
      isPublished: false,
      calenderCode: '',
      eventFee: '',
      startAt: {
        // Tips: defaultValueに無名関数を使うことで、初期値を設定するテクニック
        date: (() => {
          const tomorrow = new Date()
          tomorrow.setDate(tomorrow.getDate() + 1)
          return tomorrow
        })(),
        hour: '08',
        minute: '00',
      },
      limitAt: {
        date: (() => {
          const tomorrow = new Date()
          tomorrow.setDate(tomorrow.getDate() + 1)
          return tomorrow
        })(),
        hour: '00',
        minute: '00',
      },
    },
    mode: 'onChange',
  })

  const onSubmit = (values: SpotProgramSchemaType) => {
    startTransition(() => {
      createRequestProgram(values, currentProgramIds)
        .then((result) => {
          if (!result.success) {
            toast.error(result.error)
            return
          }

          router.push('/')
          toast.success(result.data || RESPONSE_MESSAGE.PROGRAM_CREATE_SUCCESS)
          confetti.onOpen()
        })
        .catch(() => {
          toast.error(RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR)
        })
        .finally(() => {
          router.refresh()
        })
    })
  }

  return (
    <FormProvider {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>{children}</form>
    </FormProvider>
  )
}
