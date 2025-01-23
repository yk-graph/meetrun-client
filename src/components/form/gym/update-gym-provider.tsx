'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'next/navigation'
import { useTransition } from 'react'
import { FormProvider, useForm } from 'react-hook-form'

import { Button } from '@/components/ui/button'
import { GetGymResult } from '@/types'
import { GymSchema, type GymSchemaType } from '@/validations'

interface Props {
  gymData: GetGymResult
  children: React.ReactNode
}

export const UpdateGymProvider = ({ gymData, children }: Props) => {
  const [isPending, startTransition] = useTransition()
  const router = useRouter()

  const form = useForm<GymSchemaType>({
    resolver: zodResolver(GymSchema),
    defaultValues: {
      id: gymData.id,
      name: gymData.name,
      metaTitle: gymData.metaTitle,
      metaDescription: gymData.metaDescription,
      tagline: gymData.tagline,
      prefectureCode: gymData.prefectureCode,
      cityCode: gymData.cityCode,
      access: gymData.access,
      location: gymData.location,
    },
    mode: 'onChange',
  })

  const onSubmit = (values: GymSchemaType) => {}

  return (
    <FormProvider {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-y-8">
        <div className="flex flex-col">{children}</div>

        <div className="flex justify-center">
          <Button size={'sm'} type={'submit'} disabled={!form.formState.isValid || isPending}>
            ジム情報を更新する
          </Button>
        </div>
      </form>
    </FormProvider>
  )
}
