'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'next/navigation'
import { useTransition } from 'react'
import { FormProvider, useForm } from 'react-hook-form'

import { GymSchema, type GymSchemaType } from '@/validations'
import { LoadingButton } from '@/components/ui/loading-button'

export const CreateGymProvider = ({ children }: { children: React.ReactNode }) => {
  const [isPending, startTransition] = useTransition()
  const router = useRouter()

  const form = useForm<GymSchemaType>({
    resolver: zodResolver(GymSchema),
    defaultValues: {
      name: '',
      metaTitle: '',
      metaDescription: '',
      tagline: '',
      imageFile: undefined,
      imageUrl: '',
      prefectureCode: '',
      cityCode: '',
      access: '',
      lat: 35.681236, // Tokyo Station
      lng: 139.7673068, // Tokyo Station
      staffs: [],
      stations: [],
    },
    mode: 'onChange',
  })

  const onSubmit = (values: GymSchemaType) => {}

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
