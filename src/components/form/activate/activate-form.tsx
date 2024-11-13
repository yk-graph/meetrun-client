'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'next/navigation'
import { startTransition } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import toast from 'react-hot-toast'

import { Button } from '@/components/ui/button'
import { API_MESSAGES } from '@/constants'
import { useConfetti } from '@/stores'
import { ApiResponse } from '@/types/api'
import { ActivateSchema, ActivateSchemaType } from '@/validations'

import { ActiveFormInput } from './active-form-input'

interface Props {
  userId: string
  email: string
}

export const ActivateForm = ({ userId, email }: Props) => {
  const router = useRouter()
  const confetti = useConfetti()

  const form = useForm<ActivateSchemaType>({
    resolver: zodResolver(ActivateSchema),
    defaultValues: {
      email,
      name: '',
      password: '',
      confirmPassword: '',
      gender: undefined,
      age: undefined,
      job: undefined,
    },
  })

  const onSubmit = (values: ActivateSchemaType) => {
    startTransition(() => {
      fetch(`/api/users/${userId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(values),
      })
        .then((res) => res.json())
        .then((response: ApiResponse<string>) => {
          if (response.success) {
            toast.success(response.data || API_MESSAGES.USER_UPDATE_SUCCESS)
            confetti.onOpen()
          } else {
            toast.error(response.error || API_MESSAGES.USER_UPDATE_FAILED)
          }
        })
        .catch(() => {
          toast.error('予期せぬエラーが発生しました')
        })
        .finally(() => router.push('/'))
    })
  }

  return (
    <FormProvider {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <ActiveFormInput />
        <Button type={'submit'}>登録</Button>
      </form>
    </FormProvider>
  )
}
