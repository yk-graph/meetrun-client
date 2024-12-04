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
  children: React.ReactNode
}

export const CreateRegularProgramProvider = ({ creatorId, gymId, children }: Props) => {
  const [_, startTransition] = useTransition()
  const confetti = useConfetti()
  const router = useRouter()

  const form = useForm<RegularProgramSchemaType>({
    resolver: zodResolver(RegularProgramSchema),
    defaultValues: {
      creatorId,
      gymId,
      type: 'REGULAR',
      category: undefined,
      title: '',
      description: '',
      message: '',
      imageFile: undefined, // 実際に保存する値は imageUrl カラムにGoogleCloudStorageのURLを保存する
      programFee: '',
      weekdays: [],
      startHour: '',
      startMinute: '',
      programNotes: undefined,
      isPublished: false,
    },
    mode: 'onChange',
  })

  const onSubmit = (values: RegularProgramSchemaType) => {
    console.log(values)

    startTransition(() => {
      createRegularProgram(values)
        .then((result) => {
          if (!result.success) {
            toast.error(result.error)
            return
          }

          router.push(`/my-programs/${result.data}?type=private#private`)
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
