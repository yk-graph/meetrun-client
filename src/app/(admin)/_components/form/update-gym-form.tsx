'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'next/navigation'
import { useTransition } from 'react'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import { z } from 'zod'

import { updateGym } from '@/actions/gyms'
import { GymFormContent } from '@/app/(admin)/_components/form'
import { Button } from '@/components/ui/button'
import { Form } from '@/components/ui/form'
import { ActionsReturnType, FetchGymType } from '@/types'
import { AdminGymSchema } from '@/validations'

interface UpdateGymFormProps {
  gym: FetchGymType
}

export const UpdateGymForm = ({ gym }: UpdateGymFormProps) => {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()

  const form = useForm<z.infer<typeof AdminGymSchema>>({
    resolver: zodResolver(AdminGymSchema),
    defaultValues: {
      ownerId: gym.ownerId || undefined,
      prefectureId: gym.prefectureId.toString(),
      cityId: gym.cityId.toString(),
      name: gym.name,
      description: gym.description,
      tagline: gym.tagline || undefined,
      imageUrl: gym.imageUrl,
      location: gym.location || undefined,
      access: gym.access || undefined,
      lat: gym.lat,
      lng: gym.lng,
    },
  })

  const onSubmit = (values: z.infer<typeof AdminGymSchema>) => {
    startTransition(() => {
      updateGym(gym.id, values)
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
          <GymFormContent
            form={form}
            isPending={isPending}
            owner={gym.owner ? { id: gym.owner.id, name: gym.owner.name } : null}
            type="update"
          />
        </div>

        <div className="m-auto">
          <Button type="submit" disabled={isPending} className="w-80">
            更新
          </Button>
        </div>
      </form>
    </Form>
  )
}
