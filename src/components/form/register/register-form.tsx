'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { FormProvider, useForm } from 'react-hook-form'

import { AuthModal } from '@/components/modal'
import { RegisterSchema, RegisterSchemaType } from '@/validations'

import { RegisterFooter } from './register-footer'
import { RegisterFormInput } from './register-form-input'

export const RegisterForm = () => {
  const form = useForm<RegisterSchemaType>({
    resolver: zodResolver(RegisterSchema),
    defaultValues: {
      email: '',
    },
  })

  const onSubmit = (values: RegisterSchemaType) => {
    alert(values.email)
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
