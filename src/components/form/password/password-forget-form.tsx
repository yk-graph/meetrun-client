'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'next/navigation'
import { useTransition } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import toast from 'react-hot-toast'

import { createPasswordResetToken } from '@/actions'
import { TextInput } from '@/components/input'
import { LoadingButton } from '@/components/ui/loading-button'
import { RESPONSE_MESSAGE } from '@/constants'
import { PasswordForgetSchema, PasswordForgetSchemaType } from '@/validations'

export const PasswordForgetForm = () => {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()

  const form = useForm<PasswordForgetSchemaType>({
    resolver: zodResolver(PasswordForgetSchema),
    defaultValues: {
      email: '',
    },
    mode: 'onChange',
  })

  const onSubmit = (values: PasswordForgetSchemaType) => {
    startTransition(() => {
      createPasswordResetToken(values)
        .then((result) => {
          if (!result.success) {
            throw new Error(result.error)
          }

          return result.data // 成功するとtokenが返ってくる
        })
        .then((token) => {
          return fetch('/api/send/password/reset', {
            method: 'POST',
            body: JSON.stringify({
              token,
              mailTo: values.email,
            }),
          })
        })
        .then((res) => {
          if (!res.ok) {
            throw new Error(RESPONSE_MESSAGE.SEND_MAIL_ERROR)
          }

          toast.success(RESPONSE_MESSAGE.PASSWORD_FORGET_SUCCESS)
          router.push('/')
        })
        .catch((error) => toast.error(error.message))
    })
  }

  return (
    <FormProvider {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        {/* メールアドレス */}
        <TextInput
          label="メールアドレス"
          name="email"
          type="email"
          placeholder="example@sample.com"
          description="メンバー登録時に使用したメールアドレスを入力してください"
          required
        />
        <div className="text-center">
          <LoadingButton type={'submit'} disabled={!form.formState.isValid} loading={isPending} size={'sm'}>
            メンバー登録
          </LoadingButton>
        </div>
      </form>
    </FormProvider>
  )
}
