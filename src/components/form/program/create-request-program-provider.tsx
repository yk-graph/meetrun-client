'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'next/navigation'
import { useTransition } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import toast from 'react-hot-toast'

import { createRequestProgram } from '@/actions'
import { RESPONSE_MESSAGE } from '@/constants'
import { useConfetti } from '@/stores'
import { RequestProgramSchema, type RequestProgramSchemaType } from '@/validations'

interface Props {
  creatorId: string
  gymId: string
  currentProgramIds: string[]
  children: React.ReactNode
}

export const CreateRequestProgramProvider = ({ creatorId, gymId, currentProgramIds, children }: Props) => {
  const [_, startTransition] = useTransition()
  const confetti = useConfetti()
  const router = useRouter()

  const form = useForm<RequestProgramSchemaType>({
    resolver: zodResolver(RequestProgramSchema(currentProgramIds)),
    defaultValues: {
      creatorId,
      gymId,
      type: 'REQUEST',
      category: undefined,
      id: '',
      title: '',
      description: '',
      message: '',
      // imageUrl: '',
      programFee: '',
      programNotes: undefined,
      isPublished: false,
    },
    mode: 'onChange',
  })

  const onSubmit = (values: RequestProgramSchemaType) => {
    startTransition(() => {
      createRequestProgram(values, currentProgramIds)
        .then((result) => {
          if (!result.success) {
            toast.error(result.error)
            return
          }

          router.push(`/gyms/${gymId}`)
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
