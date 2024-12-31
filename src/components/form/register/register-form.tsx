'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'next/navigation'
import { startTransition } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import toast from 'react-hot-toast'

import { register } from '@/actions'
import { AuthModal } from '@/components/modal'
import { RESPONSE_MESSAGE } from '@/constants'
import { useAuthModal } from '@/stores'
import { RegisterSchema, RegisterSchemaType } from '@/validations'

import { RegisterFooter } from './register-footer'
import { RegisterFormInput } from './register-form-input'

export const RegisterForm = () => {
  const router = useRouter()
  const { onClose } = useAuthModal()

  const form = useForm<RegisterSchemaType>({
    resolver: zodResolver(RegisterSchema),
    defaultValues: {
      email: '',
    },
  })

  const onSubmit = (values: RegisterSchemaType) => {
    startTransition(() => {
      register(values)
        .then((result) => {
          if (!result.success) {
            toast.error(result.error || RESPONSE_MESSAGE.REGISTRATION_FAILED)
            return
          }

          return result.data.token // 成功するとtokenが返ってくる
        })
        .then((token) => {
          fetch('/api/send/activate', {
            method: 'POST',
            body: JSON.stringify({
              token,
              mailTo: values.email,
            }),
          })

          toast.success(RESPONSE_MESSAGE.REGISTRATION_SUCCESS)
        })
        .catch(() => toast.error(RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR))
        .finally(() => {
          form.reset()
          router.refresh()
        })
    })
    onClose()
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
