'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'next/navigation'
import { FC, PropsWithChildren, useTransition } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import toast from 'react-hot-toast'

import { createProgram, uploadGoogleStorage } from '@/actions'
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
    const file = values.imageFile

    // 画像ファイルがない場合はエラーを表示する
    if (!file) {
      toast.error(RESPONSE_MESSAGE.IMAGE_BAD_REQUEST)
      return
    }

    startTransition(() => {
      // 1. GoogleCloudStorageにアップロードする
      uploadGoogleStorage({ file, dirName: 'programs' })
        .then((storageResult) => {
          if (!storageResult.success) {
            toast.error(RESPONSE_MESSAGE.IMAGE_UPLOAD_FAILED)
            throw new Error('Image upload failed')
          }

          // 2. imageUrlにGoogleCloudStorageのURLをセットする | Tips: serverAction にはFileオブジェクトが渡せないためimageFileは削除する
          const { imageFile, ...updateValues } = values
          updateValues.imageUrl = storageResult.data

          // 3. ユーザー情報を更新する
          return createProgram(updateValues)
        })
        .then((programResult) => {
          if (!programResult.success) {
            toast.error(programResult.error)
            throw new Error('Program create failed')
          }

          router.push('/admin/programs')
          toast.success(RESPONSE_MESSAGE.PROGRAM_CREATE_SUCCESS)
        })
        .catch((error) => {
          if (error.message !== 'Image upload failed' && error.message !== 'Program create failed') {
            toast.error(RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR)
          }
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
