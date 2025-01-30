'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'next/navigation'
import { useTransition } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import toast from 'react-hot-toast'

import { updateGym, uploadGoogleStorage } from '@/actions'
import { LoadingButton } from '@/components/ui/loading-button'
import { RESPONSE_MESSAGE } from '@/constants'
import { type GymResponse } from '@/types'
import { GymSchema, type GymSchemaType } from '@/validations'

type Props = {
  gym: GymResponse
  children: React.ReactNode
}

export const UpdateGymProvider = ({ gym, children }: Props) => {
  const [isPending, startTransition] = useTransition()
  const router = useRouter()

  const form = useForm<GymSchemaType>({
    resolver: zodResolver(GymSchema),
    defaultValues: {
      id: gym.id,
      name: gym.name,
      metaTitle: gym.metaTitle,
      metaDescription: gym.metaDescription,
      tagline: gym.tagline,
      imageFile: undefined,
      imageUrl: gym.imageUrl,
      currentImageUrl: gym.imageUrl,
      prefectureCode: gym.prefectureCode.toString(),
      cityCode: gym.cityCode.toString(),
      info: gym.info,
      lat: Number(gym.lat),
      lng: Number(gym.lng),
      staffs: gym.staffs.map(({ user }) => user.id),
      stations: gym.stations.map(({ companyCode, lineCode, stationCode }) => ({
        companyCode: companyCode.toString(),
        lineCode: lineCode.toString(),
        stationCode: stationCode.toString(),
      })),
      selectUsers: gym.staffs.map(({ user }) => ({
        userId: user.id,
        name: user.name,
        avatarUrl: user.avatarUrl,
      })),
      recommends: gym.recommends.map((recommend) => ({
        title: recommend.title,
        body: recommend.body,
        imageFile: undefined,
        currentImageUrl: recommend.imageUrl,
      })),
    },
    mode: 'onChange',
  })

  const onSubmit = (values: GymSchemaType) => {
    const file = values.imageFile

    startTransition(() => {
      if (file) {
        // 1. 画像ファイルが新規で登録されたらGoogleCloudStorageにアップロードする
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
            return updateGym(updateValues)
          })
          .then((gymResult) => {
            if (!gymResult.success) {
              toast.error(gymResult.error)
              throw new Error('Gym update failed')
            }

            router.push('/admin/gyms')
            toast.success(RESPONSE_MESSAGE.GYM_UPDATE_SUCCESS)
          })
          .catch((error) => {
            if (error.message !== 'Image upload failed' && error.message !== 'Gym update failed') {
              toast.error(RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR)
            }
          })
      } else {
        // 画像ファイルがない場合はGoogleCloudStorageにアップロードせずに更新する
        updateGym(values)
          .then((gymResult) => {
            if (!gymResult.success) {
              toast.error(gymResult.error)
              throw new Error('Gym update failed')
            }

            router.push('/admin/gyms')
            toast.success(RESPONSE_MESSAGE.GYM_UPDATE_SUCCESS)
          })
          .catch((error) => {
            if (error.message !== 'Image upload failed' && error.message !== 'Gym update failed') {
              toast.error(RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR)
            }
          })
      }
    })
  }

  return (
    <FormProvider {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-y-8">
        <div className="flex flex-col">{children}</div>

        <div className="flex items-center justify-center">
          <LoadingButton size={'sm'} type={'submit'} disabled={!form.formState.isValid} loading={isPending}>
            ジム情報を更新する
          </LoadingButton>
        </div>
      </form>
    </FormProvider>
  )
}
