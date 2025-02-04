'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'next/navigation'
import { PropsWithChildren, useTransition } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import toast from 'react-hot-toast'

import { login, register } from '@/actions'
import { LoadingButton } from '@/components/ui/loading-button'
import { RESPONSE_MESSAGE } from '@/constants'
import { RegisterSchema, RegisterSchemaType } from '@/validations'

export const RegisterProvider: React.FC<PropsWithChildren> = ({ children }) => {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()

  const form = useForm<RegisterSchemaType>({
    resolver: zodResolver(RegisterSchema),
    defaultValues: {
      name: '',
      email: '',
      tel: '',
      activeAreaCityCodes: [],
      avatarFile: undefined,
      avatarUrl: '/image/common/default-user.png',
      password: '',
      confirmPassword: '',
      requireMatching: true,
    },
    mode: 'onChange',
  })

  const onSubmit = (values: RegisterSchemaType) => {
    startTransition(() => {
      // Fileデータは送信できないため削除する
      const { avatarFile, ...updateValues } = values

      register(updateValues)
        .then((registerRes) => {
          if (!registerRes.success) {
            throw new Error(registerRes.error)
          }

          return login({
            email: values.email,
            password: values.password,
          })
        })
        .then((loginRes) => {
          if (!loginRes.success) {
            throw new Error(loginRes.error)
          }

          toast.success(RESPONSE_MESSAGE.REGISTRATION_SUCCESS)
          router.back()
        })
        .catch((error) => toast.error(error.message))
        .finally(() => {
          form.reset()
        })
    })
  }

  return (
    <FormProvider {...form}>
      {/* Tips: formとsubmitボタンとコンポーネントが同一でない場合、formのidをsubmitボタンのformタグに指定すると動作する */}
      <form id="register-form" onSubmit={form.handleSubmit(onSubmit)}>
        {children}
        <div className="text-center">
          <LoadingButton
            form="register-form"
            type={'submit'}
            disabled={!form.formState.isValid}
            loading={isPending}
            size={'sm'}
          >
            メンバー登録
          </LoadingButton>
        </div>
      </form>
    </FormProvider>
  )
}
