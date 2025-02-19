'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'next/navigation'
import { useTransition } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import toast from 'react-hot-toast'

import { updateGym } from '@/actions'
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
      subName: gym.subName,
      metaTitle: gym.metaTitle,
      metaDescription: gym.metaDescription,
      tagline: gym.tagline,
      imageFile: undefined,
      imageUrl: undefined,
      currentImageUrl: gym.imageUrl,
      prefectureCode: gym.prefectureCode.toString(),
      cityCode: gym.cityCode.toString(),
      info: gym.info,
      location: gym.location,
      lat: Number(gym.lat),
      lng: Number(gym.lng),
      locatinLink: gym.locatinLink,
      snsLink: gym.snsLink,
      externalLink: gym.externalLink,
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
    startTransition(() => {
      // serverAction にはFileオブジェクトが渡せないためimageFileは削除する
      const { imageFile, ...updateValues } = values
      // recommendのFileオブジェクトも削除する
      const updateRecommendValues = values.recommends.map((recommend) => ({
        title: recommend.title,
        body: recommend.body,
        imageUrl: recommend.imageUrl,
        currentImageUrl: recommend.currentImageUrl,
      }))
      updateValues.recommends = updateRecommendValues

      updateGym(updateValues)
        .then((result) => {
          if (!result.success) {
            toast.error(result.error)
            return
          }

          router.push('/admin/gyms')
          toast.success(RESPONSE_MESSAGE.GYM_UPDATE_SUCCESS)
        })
        .catch(() => {
          toast.error(RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR)
        })
    })
  }

  return (
    <FormProvider {...form}>
      <form id="update-gym" onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-y-8">
        <div className="flex flex-col">{children}</div>

        <div className="flex items-center justify-center">
          <LoadingButton
            form="update-gym"
            size={'sm'}
            type={'submit'}
            disabled={!form.formState.isValid}
            loading={isPending}
          >
            ジム情報を更新する
          </LoadingButton>
        </div>
      </form>
    </FormProvider>
  )
}
