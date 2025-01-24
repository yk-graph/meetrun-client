'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'next/navigation'
import { useTransition } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import toast from 'react-hot-toast'

import { createProgram, uploadGoogleStorage } from '@/actions'
import { Button } from '@/components/ui/button'
import { RESPONSE_MESSAGE } from '@/constants'
import { ProgramSchema, type ProgramSchemaType } from '@/validations'

export const CreateProgramAdminProvider = ({ children }: { children: React.ReactNode }) => {
  const [isPending, startTransition] = useTransition()
  const router = useRouter()

  const form = useForm<ProgramSchemaType>({
    resolver: zodResolver(ProgramSchema),
    defaultValues: {
      creatorId: '',
      gymId: '',
      title: '',
      description: '',
      message: '',
      imageFile: undefined, // 実際に保存する値は imageUrl カラムにGoogleCloudStorageのURLを保存する
      imageUrl: '', // 画像ファイルのGoogleCloudStorageのURL
      category: undefined,
      isOfficial: false,
      isSpecial: false,
      programNotes: undefined,
    },
    mode: 'onChange',
  })

  const onSubmit = (values: ProgramSchemaType) => {
    startTransition(() => {
      // 1. 画像ファイルをGoogleCloudStorageにアップロードする
      uploadGoogleStorage({ file: values.imageFile, dirName: 'programs' })
        .then((storageResult) => {
          if (!storageResult.success) {
            toast.error(RESPONSE_MESSAGE.IMAGE_UPLOAD_FAILED)
            throw new Error('Image upload failed')
          }

          // 2. imageUrlにGoogleCloudStorageのURLをセットする | Tips: serverAction にはFileオブジェクトが渡せないためimageFileは削除する
          const { imageFile, ...updateValues } = values
          updateValues.imageUrl = storageResult.data

          // 3. プログラムを作成する
          return createProgram(updateValues)
        })
        .then((programResult) => {
          if (!programResult.success) {
            toast.error(programResult.error)
            throw new Error('Program create failed')
          }

          router.push(`/gyms/${values.gymId}/${programResult.data}/new`)
          toast.success(`${RESPONSE_MESSAGE.PROGRAM_CREATE_SUCCESS}。\nプログラムの開催日と時間を入力してください`)
        })
        .catch((error) => {
          if (error.message !== 'Image upload failed' && error.message !== 'Program create failed') {
            toast.error(RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR)
          }
        })
        .finally(() => {
          router.refresh()
        })
    })
  }

  return (
    <FormProvider {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-y-8">
        <div className="flex flex-col">{children}</div>

        <div className="flex items-center justify-end">
          <Button size={'sm'} type={'submit'} disabled={!form.formState.isValid || isPending}>
            プログラムを作成する
          </Button>
        </div>
      </form>
    </FormProvider>
  )
}
