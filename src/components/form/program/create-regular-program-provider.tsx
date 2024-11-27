'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useTransition } from 'react'
import { FormProvider, useForm } from 'react-hook-form'

import { RegularProgramSchema, type RegularProgramSchemaType } from '@/validations'

interface Props {
  creatorId: string
  gymId: string
  currentProgramIds: string[]
  children: React.ReactNode
}

export const CreateRegularProgramProvider = ({ creatorId, gymId, currentProgramIds, children }: Props) => {
  const [_, startTransition] = useTransition()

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
      weekday: [],
      startAt: undefined,
      endAt: undefined,
      programNotes: undefined,
      isPublished: false,
    },
    mode: 'onChange',
  })

  const onSubmit = (values: RegularProgramSchemaType) => {
    const updateProgramNotes = values.programNotes.filter(
      (note) => !(note.title === undefined || note.title === '' || note.content === undefined || note.content === '')
    )

    const updateValues = {
      ...values,
      programNotes: updateProgramNotes.length ? updateProgramNotes : undefined,
    }

    console.log(updateValues)

    startTransition(() => {})
  }

  return (
    <FormProvider {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>{children}</form>
    </FormProvider>
  )
}
