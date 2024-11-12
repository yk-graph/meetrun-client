'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { startTransition } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import toast from 'react-hot-toast'

import { AuthModal } from '@/components/modal'
import { RegisterSchema, RegisterSchemaType } from '@/validations'

import { useAuthModal } from '@/stores'
import { ApiResponse } from '@/types/api'
import { RegisterFooter } from './register-footer'
import { RegisterFormInput } from './register-form-input'
import { API_MESSAGES } from '@/constants'

export const RegisterForm = () => {
  const { onClose } = useAuthModal()

  const form = useForm<RegisterSchemaType>({
    resolver: zodResolver(RegisterSchema),
    defaultValues: {
      email: '',
    },
  })

  const onSubmit = (values: RegisterSchemaType) => {
    startTransition(() => {
      fetch('/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(values),
      })
        .then((res) => res.json())
        .then((response: ApiResponse<string>) => {
          if (response.success) {
            toast.success(response.data || API_MESSAGES.REGISTRATION_SUCCESS)
            form.reset()
          } else {
            toast.error(response.error || API_MESSAGES.REGISTRATION_FAILED)
          }
        })
        .catch((error) => {
          toast.error('予期せぬエラーが発生しました')
        })
        .finally(() => onClose())
    })
  }

  return (
    <FormProvider {...form}>
      <AuthModal title="会員登録" footerContent={<RegisterFooter />}>
        <form id="register-form" onSubmit={form.handleSubmit(onSubmit)}>
          <RegisterFormInput />
        </form>
      </AuthModal>
    </FormProvider>
  )
}
