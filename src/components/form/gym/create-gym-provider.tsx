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

export const CreateGymProvider: FC<PropsWithChildren> = ({ children }) => {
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

  const onSubmit = async (values: GymSchemaType) => {
    const file = values.imageFile
    const recommendImageFiles = values.recommends.map((recommend) => recommend.imageFile)
    const hadRecommendImageFiles = recommendImageFiles.some((file) => file)

    // 画像ファイルがない場合はエラーを表示する
    if (!file) {
      toast.error(RESPONSE_MESSAGE.IMAGE_BAD_REQUEST)
      return
    }

    // PR登録情報にデータが入っているが画像がない場合はエラーを表示する
    if (values.recommends.length > 0 && !hadRecommendImageFiles) {
      toast.error(RESPONSE_MESSAGE.IMAGE_BAD_REQUEST)
      return
    }

    try {
      startTransition(async () => {
        // 1. Gymの画像とPR登録情報の画像をGoogleCloudStorageにアップロードする
        const storageResults = await Promise.all([
          uploadGoogleStorage({ file, dirName: 'gyms' }),
          ...recommendImageFiles.map((file) => uploadGoogleStorage({ file: file!, dirName: 'gym-recommends' })),
        ])

        const [gymStorageResult, ...recommendStorageResults] = storageResults

        if (!gymStorageResult.success) {
          toast.error(RESPONSE_MESSAGE.IMAGE_UPLOAD_FAILED)
          return
        }

        if (recommendStorageResults.some((result) => !result.success)) {
          toast.error(RESPONSE_MESSAGE.IMAGE_UPLOAD_FAILED)
          return
        }

        // 2. imageUrlにGoogleCloudStorageのURLをセットする | Tips: serverAction にはFileオブジェクトが渡せないためimageFileは削除する
        const { imageFile, ...updateValues } = values
        updateValues.imageUrl = gymStorageResult.data
        updateValues.recommends = values.recommends.map((recommend, index) => ({
          title: recommend.title,
          body: recommend.body,
          imageUrl: recommendStorageResults[index].data,
        }))

        // 3. ジム情報を更新する
        const gymResult = await createGym(updateValues)

        if (!gymResult.success) {
          toast.error(gymResult.error)
          return
        }

        router.push('/admin/gyms')
        toast.success(RESPONSE_MESSAGE.GYM_CREATE_SUCCESS)
      })
    } catch (error) {
      toast.error(RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR)
    }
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
