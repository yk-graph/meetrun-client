'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'next/navigation'
import { startTransition } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import toast from 'react-hot-toast'

import { login } from '@/actions'
import { AuthModal } from '@/components/modal'
import { RESPONSE_MESSAGE } from '@/constants'
import { useAuthModal } from '@/stores'
import { LoginSchema, LoginSchemaType } from '@/validations'

import { LoginFooter } from './login-footer'
import { LoginFormInput } from './login-form-input'

export const LoginForm = () => {
  const router = useRouter()
  const { onClose } = useAuthModal()

  const form = useForm<LoginSchemaType>({
    resolver: zodResolver(LoginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  })

  const onSubmit = (values: LoginSchemaType) => {
    startTransition(() => {
      login(values)
        .then((loginResult) => {
          if (!loginResult.success) {
            toast.error(loginResult.error || RESPONSE_MESSAGE.LOGIN_FAILED)
            return
          }

          toast.success(RESPONSE_MESSAGE.LOGIN_SUCCESS)
          router.refresh()
        })
        .catch(() => toast.error(RESPONSE_MESSAGE.INTERNAL_SERVER_ERROR))
        .finally(() => {
          form.reset()
          onClose()
        })
    })
  }

  return (
    <FormProvider {...form}>
      <AuthModal title="ログイン" footerContent={<LoginFooter />}>
        <form id="login-form" onSubmit={form.handleSubmit(onSubmit)}>
          <LoginFormInput />
        </form>
      </AuthModal>
    </FormProvider>
  )
}
