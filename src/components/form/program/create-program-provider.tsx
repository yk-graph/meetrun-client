'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'next/navigation'
import { FC, PropsWithChildren, useTransition } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import toast from 'react-hot-toast'

import { createProgram } from '@/actions'
import { LoadingButton } from '@/components/ui/loading-button'
import { RESPONSE_MESSAGE } from '@/constants'
import { ProgramSchema, type ProgramSchemaType } from '@/validations'

export const CreateProgramProvider: FC<PropsWithChildren> = ({ children }) => {
  const [isPending, startTransition] = useTransition()
  const router = useRouter()

  const form = useForm<ProgramSchemaType>({
    resolver: zodResolver(ProgramSchema),
    defaultValues: {
      id: '',
      creator: undefined,
      title: '',
      description: '',
      metaTitle: '',
      metaDescription: '',
      category: undefined,
      imageFile: undefined,
      imageUrl: undefined,
      currentImageUrl: undefined,
      fee: '',
      message: '',
      info: '',
      notes: [],
    },
    mode: 'onChange',
  })

  const onSubmit = (values: ProgramSchemaType) => {
    startTransition(() => {
      // serverAction にはFileオブジェクトが渡せないためimageFileは削除する
      const { imageFile, ...updateValues } = values
      // notesのFileオブジェクトも削除する
      const updateNotesValues = values.notes.map((note) => ({
        title: note.title,
        body: note.body,
        imageUrl: note.imageUrl,
      }))
      updateValues.notes = updateNotesValues

      createProgram(updateValues)
        .then((result) => {
          if (!result.success) {
            toast.error(result.error)
            return
          }

          router.push('/admin/programs')
          toast.success(RESPONSE_MESSAGE.PROGRAM_CREATE_SUCCESS)
        })
        .catch(() => {
          toast.error(RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR)
        })
    })
  }

  return (
    <FormProvider {...form}>
      <form id="create-program" onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-y-8">
        <div className="flex flex-col">{children}</div>

        <div className="flex items-center justify-center">
          <LoadingButton
            form="create-program"
            size={'sm'}
            type={'submit'}
            disabled={!form.formState.isValid}
            loading={isPending}
          >
            プログラムを作成する
          </LoadingButton>
        </div>
      </form>
    </FormProvider>
  )
}
