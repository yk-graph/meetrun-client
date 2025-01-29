'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'next/navigation'
import { FC, PropsWithChildren, useTransition } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import toast from 'react-hot-toast'

import { createGym, uploadGoogleStorage } from '@/actions'
import { LoadingButton } from '@/components/ui/loading-button'
import { RESPONSE_MESSAGE } from '@/constants'
import { GymSchema, type GymSchemaType } from '@/validations'

export const CreateProgramProvider: FC<PropsWithChildren> = ({ children }) => {
  const [isPending, startTransition] = useTransition()
  const router = useRouter()

  const form = useForm<GymSchemaType>({
    resolver: zodResolver(GymSchema),
    defaultValues: {
      id: '',
      name: '',
      metaTitle: '',
      metaDescription: '',
      tagline: '',
      imageFile: undefined,
      imageUrl: undefined,
      currentImageUrl: undefined,
      prefectureCode: '',
      cityCode: '',
      info: '',
      lat: 35.681236, // Tokyo Station
      lng: 139.7673068, // Tokyo Station
      staffs: [],
      stations: [],
      selectUsers: [],
    },
    mode: 'onChange',
  })

  const onSubmit = (values: GymSchemaType) => {
    const file = values.imageFile

    // 画像ファイルがない場合はエラーを表示する
    if (!file) {
      toast.error(RESPONSE_MESSAGE.IMAGE_BAD_REQUEST)
      return
    }

    startTransition(() => {
      // 1. GoogleCloudStorageにアップロードする
      uploadGoogleStorage({ file, dirName: 'gyms' })
        .then((storageResult) => {
          if (!storageResult.success) {
            toast.error(RESPONSE_MESSAGE.IMAGE_UPLOAD_FAILED)
            throw new Error('Image upload failed')
          }

          // 2. imageUrlにGoogleCloudStorageのURLをセットする | Tips: serverAction にはFileオブジェクトが渡せないためimageFileは削除する
          const { imageFile, ...updateValues } = values
          updateValues.imageUrl = storageResult.data

          // 3. ユーザー情報を更新する
          return createGym(updateValues)
        })
        .then((gymResult) => {
          if (!gymResult.success) {
            toast.error(gymResult.error)
            throw new Error('Gym create failed')
          }

          router.push('/admin/gyms')
          toast.success(RESPONSE_MESSAGE.GYM_CREATE_SUCCESS)
        })
        .catch((error) => {
          if (error.message !== 'Image upload failed' && error.message !== 'Gym create failed') {
            toast.error(RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR)
          }
        })
    })
  }

  return (
    <FormProvider {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-y-8">
        <div className="flex flex-col">{children}</div>

        <div className="flex items-center justify-center">
          <LoadingButton size={'sm'} type={'submit'} disabled={!form.formState.isValid} loading={isPending}>
            ジムを作成する
          </LoadingButton>
        </div>
      </form>
    </FormProvider>
  )
}
