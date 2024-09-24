'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'next/navigation'
import { useEffect, useState, useTransition } from 'react'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import { z } from 'zod'

import { postGym } from '@/actions/gyms'
import { GymFormContent } from '@/app/(admin)/_components/form'
import { Button } from '@/components/ui/button'
import { Form } from '@/components/ui/form'
import { ActionsReturnType } from '@/types'
import { AdminGymSchema } from '@/validations'

export type Location = {
  lat: number
  lng: number
}

export const CreateGymForm = () => {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()

  const form = useForm<z.infer<typeof AdminGymSchema>>({
    resolver: zodResolver(AdminGymSchema),
    defaultValues: {
      ownerId: undefined,
      prefectureId: '',
      cityId: '',
      name: '',
      description: '',
      tagline: undefined,
      imageUrl: '',
      location: undefined,
      access: undefined,
      lat: 35.681236, // Tokyo Station
      lng: 139.7673068, // Tokyo Station
    },
  })

  const onSubmit = (values: z.infer<typeof AdminGymSchema>) => {
    startTransition(() => {
      postGym(values)
        .then((res: ActionsReturnType) => {
          if (res.success) {
            toast.success(res.message)
            router.push('/admin/gyms')
          } else {
            toast.error(res.message)
          }
        })
        .catch(() => toast.error('エラーが発生しました。時間をおいて再度お試しください'))
    })
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="h-[calc(100%-48px)] flex flex-col gap-y-8">
        <div className="flex-1 overflow-y-scroll">
          <GymFormContent form={form} isPending={isPending} type="create" />
        </div>

        <div className="m-auto">
          <Button type="submit" disabled={isPending} className="w-80">
            ジムを登録
          </Button>
        </div>
      </form>
    </Form>
  )
}
