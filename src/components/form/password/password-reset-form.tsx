'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'next/navigation'
import { useTransition } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import toast from 'react-hot-toast'

import { updatePassword } from '@/actions'
import { PasswordInput } from '@/components/input'
import { LoadingButton } from '@/components/ui/loading-button'
import { PasswordResetSchema, PasswordResetSchemaType } from '@/validations'

export const PasswordResetForm = ({ userId }: { userId: string }) => {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()

  const form = useForm<PasswordResetSchemaType>({
    resolver: zodResolver(PasswordResetSchema),
    defaultValues: {
      password: '',
      confirmPassword: '',
    },
    mode: 'onChange',
  })

  const onSubmit = (values: PasswordResetSchemaType) => {
    const val = { ...values, userId }

    startTransition(() => {
      updatePassword({ ...values, userId })
        .then((result) => {
          if (!result.success) {
            throw new Error(result.error)
          }

          toast.success(result.data)
          router.push('/')
        })
        .catch((error) => toast.error(error.message))
    })
  }

  return (
    <FormProvider {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        {/* パスワード */}
        <PasswordInput label="パスワード" name="password" placeholder="8文字以上" required />
        {/* パスワード確認 */}
        <PasswordInput label="パスワード確認" name="confirmPassword" placeholder="8文字以上" required />
        <div className="text-center">
          <LoadingButton type={'submit'} disabled={!form.formState.isValid} loading={isPending} size={'sm'}>
            パスワード再設定
          </LoadingButton>
        </div>
      </form>
    </FormProvider>
  )
}
