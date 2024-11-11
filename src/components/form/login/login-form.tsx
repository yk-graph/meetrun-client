'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { FormProvider, useForm } from 'react-hook-form'

import { AuthModal } from '@/components/modal'
import { LoginSchema, LoginSchemaType } from '@/validations'

import { LoginFooter } from './login-footer'
import { LoginFormInput } from './login-form-input'

export const LoginForm = () => {
  const form = useForm<LoginSchemaType>({
    resolver: zodResolver(LoginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  })

  const onSubmit = (values: LoginSchemaType) => {
    alert(values.email)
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
