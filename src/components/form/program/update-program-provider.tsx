'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'next/navigation'
import { useTransition } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import toast from 'react-hot-toast'

import { updateProgram } from '@/actions'
import { LoadingButton } from '@/components/ui/loading-button'
import { RESPONSE_MESSAGE } from '@/constants'
import { type ProgramResponse } from '@/types'
import { ProgramSchema, type ProgramSchemaType } from '@/validations'

type Props = {
  program: ProgramResponse
  children: React.ReactNode
}

export const UpdateProgramProvider = ({ program, children }: Props) => {
  const [isPending, startTransition] = useTransition()
  const router = useRouter()

  const form = useForm<ProgramSchemaType>({
    resolver: zodResolver(ProgramSchema),
    defaultValues: {
      id: program.id,
      creator: {
        userId: program.creator.id,
        name: program.creator.name,
        avatarUrl: program.creator.avatarUrl,
      },
      title: program.title,
      description: program.description,
      metaTitle: program.metaTitle,
      metaDescription: program.metaDescription,
      category: program.category,
      imageFile: undefined,
      imageUrl: undefined,
      currentImageUrl: program.imageUrl,
      fee: program.fee,
      message: program.message,
      info: program.info,
      notes: program.notes.map((note) => ({
        title: note.title,
        body: note.body,
        imageFile: undefined,
        currentImageUrl: note.imageUrl,
      })),
    },
    mode: 'onChange',
  })

  const onSubmit = (values: ProgramSchemaType) => {
    startTransition(() => {
      // serverAction にはFileオブジェクトが渡せないためimageFileは削除する
      const { imageFile, ...updateValues } = values
      // noteのFileオブジェクトも削除する
      const updateNoteValues = values.notes.map((note) => ({
        title: note.title,
        body: note.body,
        imageUrl: note.imageUrl,
        currentImageUrl: note.currentImageUrl,
      }))
      updateValues.notes = updateNoteValues

      updateProgram(updateValues)
        .then((result) => {
          if (!result.success) {
            toast.error(result.error)
            return
          }

          router.push('/admin/programs')
          toast.success(RESPONSE_MESSAGE.PROGRAM_UPDATE_SUCCESS)
        })
        .catch(() => {
          toast.error(RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR)
        })
    })
  }

  return (
    <FormProvider {...form}>
      <form id="update-program" onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-y-8">
        <div className="flex flex-col">{children}</div>

        <div className="flex items-center justify-center">
          <LoadingButton
            form="update-program"
            size={'sm'}
            type={'submit'}
            disabled={!form.formState.isValid}
            loading={isPending}
          >
            プログラム情報を更新する
          </LoadingButton>
        </div>
      </form>
    </FormProvider>
  )
}
