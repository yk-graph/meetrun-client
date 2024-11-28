'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'next/navigation'
import { useTransition } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import toast from 'react-hot-toast'

import { createRegularProgram } from '@/actions'
import { RESPONSE_MESSAGE } from '@/constants'
import { useConfetti } from '@/stores'
import { RegularProgramSchema, type RegularProgramSchemaType } from '@/validations'

interface Props {
  creatorId: string
  gymId: string
  currentProgramIds: string[]
  children: React.ReactNode
}

export const CreateRegularProgramProvider = ({ creatorId, gymId, currentProgramIds, children }: Props) => {
  const [_, startTransition] = useTransition()
  const confetti = useConfetti()
  const router = useRouter()

  const form = useForm<RegularProgramSchemaType>({
    resolver: zodResolver(RegularProgramSchema(currentProgramIds)),
    defaultValues: {
      creatorId,
      gymId,
      type: 'REGULAR',
      category: undefined,
      id: '',
      title: '',
      description: '',
      message: '',
      // imageUrl: '',
      programFee: '',
      weekdays: [],
      startAt: undefined,
      endAt: undefined,
      programNotes: undefined,
      isPublished: false,
    },
    mode: 'onChange',
  })

  const onSubmit = (values: RegularProgramSchemaType) => {
    startTransition(() => {
      createRegularProgram(values, currentProgramIds)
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
