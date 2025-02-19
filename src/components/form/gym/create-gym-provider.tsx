'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'next/navigation'
import { FC, PropsWithChildren, useTransition } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import toast from 'react-hot-toast'

import { createGym } from '@/actions'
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
      subName: '',
      metaTitle: '',
      metaDescription: '',
      tagline: '',
      imageFile: undefined,
      imageUrl: undefined,
      currentImageUrl: undefined,
      prefectureCode: '',
      cityCode: '',
      info: '',
      location: '',
      lat: 35.681236, // Tokyo Station
      lng: 139.7673068, // Tokyo Station
      locatinLink: undefined,
      snsLink: undefined,
      externalLink: undefined,
      staffs: [],
      stations: [],
      recommends: [],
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
      }))
      updateValues.recommends = updateRecommendValues

      createGym(updateValues)
        .then((result) => {
          if (!result.success) {
            toast.error(result.error)
            return
          }

          router.push('/admin/gyms')
          toast.success(RESPONSE_MESSAGE.GYM_CREATE_SUCCESS)
        })
        .catch(() => {
          toast.error(RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR)
        })
    })
  }

  return (
    <FormProvider {...form}>
      <form id="create-gym" onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-y-8">
        <div className="flex flex-col">{children}</div>

        <div className="flex items-center justify-center">
          <LoadingButton
            form="create-gym"
            size={'sm'}
            type={'submit'}
            disabled={!form.formState.isValid}
            loading={isPending}
          >
            ジムを作成する
          </LoadingButton>
        </div>
      </form>
    </FormProvider>
  )
}
